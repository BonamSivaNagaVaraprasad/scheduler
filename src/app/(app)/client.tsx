'use client';

import React, { useState, useMemo } from 'react';
import { format, isSameDay } from 'date-fns';
import { AnimatePresence, motion } from 'framer-motion';

import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Task } from '@/lib/types';
import { CalendarView } from './calendar-view';
import { CreateTaskDialog } from './create-task-dialog';
import { TaskList } from './task-list';

export function DashboardClient({ initialTasks }: { initialTasks: Task[] }) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const handleTaskCreate = (newTaskData: Omit<Task, 'id' | 'completed'>) => {
    const newTask: Task = {
      ...newTaskData,
      id: crypto.randomUUID(),
      completed: false,
    };
    setTasks((prev) => [...prev, newTask].sort((a,b) => a.deadline.getTime() - b.deadline.getTime()));
  };

  const handleTaskChange = (updatedTask: Task) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
  };

  const tasksForSelectedDay = useMemo(() => {
    if (!selectedDate) return [];
    return tasks.filter((task) => isSameDay(task.deadline, selectedDate));
  }, [tasks, selectedDate]);

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-6 p-4 sm:p-6">
      <PageHeader title="Dashboard">
        <CreateTaskDialog onTaskCreate={handleTaskCreate} />
      </PageHeader>
      <div className="grid flex-1 items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="grid auto-rows-max items-start gap-6 lg:col-span-2">
          <Card>
             <CardHeader>
                <CardTitle>Calendar</CardTitle>
            </CardHeader>
            <CardContent>
              <CalendarView
                tasks={tasks}
                selectedDate={selectedDate}
                onSelectDate={setSelectedDate}
              />
            </CardContent>
          </Card>
        </div>
        <div className="grid auto-rows-max items-start gap-6">
           <Card className="sticky top-20">
            <CardHeader>
              <CardTitle>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedDate ? selectedDate.toISOString() : 'none'}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    Tasks for {selectedDate ? format(selectedDate, 'PPP') : '...'}
                  </motion.div>
                </AnimatePresence>
              </CardTitle>
            </CardHeader>
            <CardContent>
               <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedDate ? selectedDate.toISOString() : 'none'}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2, delay: 0.1 }}
                  >
                    <TaskList tasks={tasksForSelectedDay} onTaskChange={handleTaskChange} />
                  </motion.div>
                </AnimatePresence>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
