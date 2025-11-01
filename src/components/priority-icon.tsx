import { ArrowDown, ArrowUp, Minus } from 'lucide-react';
import type { Task } from '@/lib/types';
import { cn } from '@/lib/utils';

export function PriorityIcon({
  priority,
  className,
}: {
  priority: Task['priority'];
  className?: string;
}) {
  const iconMap: Record<Task['priority'], React.ReactNode> = {
    high: <ArrowUp className={cn('text-destructive', className)} />,
    medium: <Minus className={cn('text-warning', className)} />,
    low: <ArrowDown className={cn('text-muted-foreground', className)} />,
  };
  return iconMap[priority];
}
