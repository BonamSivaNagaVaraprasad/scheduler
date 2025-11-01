import { initialTasks } from '@/lib/data';
import { AIClient } from './client';

export default function AISchedulerPage() {
  // In a real app, you'd fetch user-specific tasks here.
  const nonCompletedTasks = initialTasks.filter((t) => !t.completed);
  return <AIClient tasks={nonCompletedTasks} />;
}
