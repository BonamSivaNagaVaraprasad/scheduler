import { initialTasks } from '@/lib/data';
import { DashboardClient } from './client';

export default function DashboardPage() {
  return <DashboardClient initialTasks={initialTasks} />;
}
