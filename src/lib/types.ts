export type Task = {
  id: string;
  title: string;
  description: string;
  deadline: Date;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  duration: number; // in hours
};
