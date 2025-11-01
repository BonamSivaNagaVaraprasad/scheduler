'use client';

import { Calendar } from '@/components/ui/calendar';
import type { Task } from '@/lib/types';
import { cn } from '@/lib/utils';

interface CalendarViewProps {
  tasks: Task[];
  selectedDate: Date | undefined;
  onSelectDate: (date: Date | undefined) => void;
  className?: string;
}

export function CalendarView({
  tasks,
  selectedDate,
  onSelectDate,
  className,
}: CalendarViewProps) {
  return (
    <Calendar
      mode="single"
      selected={selectedDate}
      onSelect={onSelectDate}
      className={cn('p-0', className)}
      modifiers={{
        taskDay: tasks.filter(t => !t.completed).map((task) => task.deadline),
      }}
      modifiersClassNames={{
        taskDay: 'task-day',
      }}
    />
  );
}
