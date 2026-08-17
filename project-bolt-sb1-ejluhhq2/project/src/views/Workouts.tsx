import { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import type { Workout, Category, Difficulty } from '@/data';
import WorkoutCard from '@/components/WorkoutCard';

interface WorkoutsProps {
  workouts: Workout[];
  onSelectWorkout: (w: Workout) => void;
}

const categories: (Category | 'All')[] = ['All', 'Strength', 'Cardio', 'HIIT', 'Mobility', 'Yoga'];
const difficulties: (Difficulty | 'All')[] = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function Workouts({ workouts, onSelectWorkout }: WorkoutsProps) {
  const [category, setCategory] = useState<Category | 'All'>('All');
  const [difficulty, setDifficulty] = useState<Difficulty | 'All'>('All');
  const [query, setQuery] = useState('');

  const filtered = workouts.filter((w) => {
    if (category !== 'All' && w.category !== category) return false;
    if (difficulty !== 'All' && w.difficulty !== difficulty) return false;
    if (query && !w.title.toLowerCase().includes(query.toLowerCase()) && !w.trainer.toLowerCase().includes(query.toLowerCase()))
      return false;
    return true;
  });

  return (
    <div className="space-y-6 p-4 lg:p-8">
      <div className="animate-fade-up">
        <h1 className="font-display text-2xl font-bold text-ink-100 sm:text-3xl">Workout Library</h1>
        <p className="text-sm text-ink-400">Browse {workouts.length} sessions across all categories</p>
      </div>

      <div className="animate-fade-up animation-delay-100 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or trainer..."
            className="w-full rounded-2xl border border-ink-700/40 bg-ink-850 py-3.5 pl-11 pr-4 text-sm text-ink-100 placeholder-ink-400 outline-none transition-all focus:border-lime-500/40 focus:ring-2 focus:ring-lime-500/10"
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-ink-400" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`shrink-0 rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                  category === cat
                    ? 'bg-lime-500 text-white'
                    : 'border border-ink-700/40 bg-ink-850 text-ink-300 hover:border-ink-600/60 hover:text-ink-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
          {difficulties.map((diff) => (
            <button
              key={diff}
              onClick={() => setDifficulty(diff)}
              className={`shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                difficulty === diff
                  ? 'bg-ink-700/60 text-ink-100 ring-1 ring-ink-600/40'
                  : 'text-ink-400 hover:text-ink-200'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-ink-700/40 bg-ink-850 py-20">
          <p className="font-display text-lg font-semibold text-ink-100">No workouts found</p>
          <p className="mt-1 text-sm text-ink-400">Try adjusting your filters or search term</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((w, i) => (
            <WorkoutCard key={w.id} workout={w} onClick={() => onSelectWorkout(w)} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
