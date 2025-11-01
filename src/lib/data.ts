import type { Task } from './types';

export const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Finalize Q3 Report',
    description: 'Compile all data and create the final report document.',
    deadline: new Date(new Date().setDate(new Date().getDate() + 5)),
    priority: 'high',
    completed: false,
    duration: 4,
  },
  {
    id: '2',
    title: 'Team Meeting Prep',
    description: 'Prepare agenda and slides for the weekly sync.',
    deadline: new Date(new Date().setDate(new Date().getDate() + 2)),
    priority: 'medium',
    completed: true,
    duration: 1,
  },
  {
    id: '3',
    title: 'Update Project Board',
    description: 'Move tasks on the Kanban board to reflect current status.',
    deadline: new Date(new Date().setDate(new Date().getDate() + 1)),
    priority: 'low',
    completed: false,
    duration: 1,
  },
  {
    id: '4',
    title: 'Design Mockups',
    description: 'Create new mockups for the user profile page.',
    deadline: new Date(new Date().setDate(new Date().getDate() + 10)),
    priority: 'high',
    completed: false,
    duration: 8,
  },
  {
    id: '5',
    title: 'Plan social media campaign',
    description: 'Outline posts for the next two weeks.',
    deadline: new Date(),
    priority: 'medium',
    completed: false,
    duration: 3,
  },
];
