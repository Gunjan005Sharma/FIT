import { Menu, Search, Bell, Flame } from 'lucide-react';

interface TopBarProps {
  title: string;
  subtitle: string;
  onMenuClick: () => void;
}

export default function TopBar({ title, subtitle, onMenuClick }: TopBarProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-ink-700/40 bg-ink-950/80 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4 px-4 py-4 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-ink-300 hover:bg-ink-700/40 hover:text-ink-100 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <h2 className="font-display text-xl font-bold text-ink-100 sm:text-2xl">{title}</h2>
            <p className="hidden text-sm text-ink-400 sm:block">{subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <input
              type="text"
              placeholder="Search workouts..."
              className="w-56 rounded-xl border border-ink-700/40 bg-ink-850 py-2.5 pl-10 pr-4 text-sm text-ink-100 placeholder-ink-400 outline-none transition-all focus:border-lime-500/40 focus:ring-2 focus:ring-lime-500/10 lg:w-64"
            />
          </div>

          <button className="relative flex h-10 w-10 items-center justify-center rounded-xl text-ink-300 transition-colors hover:bg-ink-700/40 hover:text-ink-100">
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-coral-500 ring-2 ring-ink-900" />
          </button>

          <div className="flex items-center gap-2 rounded-xl border border-lime-500/20 bg-lime-500/5 px-3 py-2">
            <Flame className="h-4 w-4 text-lime-600" />
            <span className="text-sm font-semibold text-lime-700">12</span>
          </div>

          <button className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl ring-2 ring-lime-500/30 transition-all hover:ring-lime-500/60">
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-ink-700 to-ink-850 font-display text-sm font-bold text-lime-600">
              A
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
