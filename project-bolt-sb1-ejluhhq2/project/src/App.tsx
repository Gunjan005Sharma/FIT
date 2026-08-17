import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import TopBar from '@/components/TopBar';
import WorkoutModal from '@/components/WorkoutModal';
import Dashboard from '@/views/Dashboard';
import Workouts from '@/views/Workouts';
import Progress from '@/views/Progress';
import Profile from '@/views/Profile';
import {
  workouts,
  stats,
  weeklyActivity,
  progressData,
  achievements,
  type View,
  type Workout,
} from '@/data';

const viewMeta: Record<View, { title: string; subtitle: string }> = {
  dashboard: { title: 'Dashboard', subtitle: 'Your fitness at a glance' },
  workouts: { title: 'Workouts', subtitle: 'Explore training sessions' },
  progress: { title: 'Progress', subtitle: 'Track your performance over time' },
  profile: { title: 'Profile', subtitle: 'Your account and settings' },
};

export default function App() {
  const [view, setView] = useState<View>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null);

  const handleNavigate = (v: View) => {
    setView(v);
    setSidebarOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-ink-950">
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/WhatsApp_Image_2026-08-16_at_20.50.53.jpeg')" }}
      />
      <div className="fixed inset-0 -z-10 bg-ink-950/80 backdrop-blur-[2px]" />

      <Sidebar
        current={view}
        onNavigate={handleNavigate}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="lg:pl-72">
        <TopBar
          title={viewMeta[view].title}
          subtitle={viewMeta[view].subtitle}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main>
          {view === 'dashboard' && (
            <Dashboard
              workouts={workouts}
              stats={stats}
              weeklyActivity={weeklyActivity}
              onSelectWorkout={setSelectedWorkout}
              onNavigate={(v) => setView(v)}
            />
          )}
          {view === 'workouts' && (
            <Workouts workouts={workouts} onSelectWorkout={setSelectedWorkout} />
          )}
          {view === 'progress' && (
            <Progress
              progressData={progressData}
              weeklyActivity={weeklyActivity}
              achievements={achievements}
            />
          )}
          {view === 'profile' && <Profile />}
        </main>
      </div>

      <WorkoutModal workout={selectedWorkout} onClose={() => setSelectedWorkout(null)} />
    </div>
  );
}
