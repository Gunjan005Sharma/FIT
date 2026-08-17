import {
  LayoutDashboard,
  Dumbbell,
  TrendingUp,
  User,
  Activity,
  X,
} from 'lucide-react';
import type { View } from '@/data';

interface SidebarProps {
  current: View;
  onNavigate: (view: View) => void;
  isOpen: boolean;
  onClose: () => void;
}

const navItems: { id: View; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'workouts', label: 'Workouts', icon: Dumbbell },
  { id: 'progress', label: 'Progress', icon: TrendingUp },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function Sidebar({ current, onNavigate, isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-ink-500/40 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col glass-strong border-r border-ink-700/40 transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-lime-400 to-lime-600">
              <Activity className="h-6 w-6 text-white" strokeWidth={2.5} />
              <div className="absolute inset-0 rounded-xl bg-lime-400 opacity-30 blur-md" />
            </div>
            <div>
              <h1 className="font-display text-xl font-extrabold tracking-tight text-ink-100">
                PULSE
              </h1>
              <p className="text-xs font-medium text-ink-400">Fitness Training</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-ink-400 hover:text-ink-100 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-4 py-4">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-ink-500">
            Menu
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = current === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 ${
                  active
                    ? 'bg-lime-500/10 text-lime-700'
                    : 'text-ink-300 hover:bg-ink-700/40 hover:text-ink-100'
                }`}
              >
                <div className="relative">
                  <Icon
                    className={`h-5 w-5 transition-transform duration-200 group-hover:scale-110 ${
                      active ? 'text-lime-600' : ''
                    }`}
                    strokeWidth={2}
                  />
                </div>
                <span>{item.label}</span>
                {active && (
                  <div className="ml-auto h-1.5 w-1.5 rounded-full bg-lime-500" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-ink-800 to-ink-900 p-5 border border-ink-700/40">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-lime-400/20 blur-2xl" />
            <div className="relative">
              <div className="mb-2 flex items-center gap-2">
                <div className="flex h-2 w-2 items-center justify-center">
                  <div className="absolute h-2 w-2 animate-pulse rounded-full bg-lime-500" />
                  <div className="h-2 w-2 rounded-full bg-lime-500" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-lime-600">
                  Streak Active
                </span>
              </div>
              <p className="mb-1 font-display text-3xl font-extrabold text-ink-100">
                12 <span className="text-lg font-semibold text-ink-300">days</span>
              </p>
              <p className="text-xs text-ink-400">Keep it up! 18 days to your next badge.</p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-ink-600">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-lime-400 to-lime-500"
                  style={{ width: '40%' }}
                />
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
