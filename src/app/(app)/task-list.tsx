'use client';

import React from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { PriorityIcon } from '@/components/priority-icon';
import type { Task } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Paperclip } from 'lucide-react';
import { ConfettiCanon } from '@/components/confetti-canon';

interface TaskListProps {
  tasks: Task[];
  onTaskChange: (updatedTask: Task) => void;
}

function TaskItem({
  task,
  onTaskChange,
}: {
  task: Task;
  onTaskChange: (updatedTask: Task) => void;
}) {
  const [showConfetti, setShowConfetti] = React.useState(false);

  const handleCheckedChange = (checked: boolean) => {
    // Trigger confetti only when completing the task, not un-completing
    if (checked && !task.completed) {
      setShowConfetti(true);
    }
    onTaskChange({ ...task, completed: checked });
  };
  
  React.useEffect(() => {
    if (showConfetti) {
      const timer = setTimeout(() => setShowConfetti(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [showConfetti]);

  return (
    <div className="relative flex items-start gap-3 p-3 transition-colors rounded-lg hover:bg-muted/50">
      {showConfetti && <ConfettiCanon count={50} />}
      <Checkbox
        id={`task-${task.id}`}
        checked={task.completed}
        onCheckedChange={handleCheckedChange}
        className="mt-1"
        aria-label={`Mark task "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
      />
      <div className="flex-1 grid gap-1">
        <label
          htmlFor={`task-${task.id}`}
          className={cn(
            'font-medium transition-all',
            task.completed && 'line-through text-muted-foreground'
          )}
        >
          {task.title}
        </label>
        {task.description && (
            <p className={cn('text-sm text-muted-foreground transition-all', task.completed && 'line-through')}>
                {task.description}
            </p>
        )}
      </div>
      <PriorityIcon priority={task.priority} className="shrink-0" />
    </div>
  );
}

export function TaskList({ tasks, onTaskChange }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-12 text-center text-muted-foreground">
        <Paperclip className="size-8" />
        <p className="text-sm font-medium">No tasks for this day.</p>
        <p className="text-xs">Create a new task or select another date.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onTaskChange={onTaskChange} />
      ))}
    </div>
  );
}
