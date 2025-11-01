'use client';

import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import {
  getSmartScheduleSuggestions,
  type SmartScheduleSuggestionsOutput,
} from '@/ai/flows/smart-schedule-suggestions';
import { useToast } from '@/hooks/use-toast';
import type { Task } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { PageHeader } from '@/components/page-header';
import { Skeleton } from '@/components/ui/skeleton';

export function AIClient({ tasks }: { tasks: Task[] }) {
  const [suggestions, setSuggestions] =
    useState<SmartScheduleSuggestionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsLoading(true);
    setSuggestions(null);
    try {
      const input = {
        tasks: tasks.map((task) => ({
          description: task.title,
          deadline: task.deadline.toISOString().split('T')[0], // YYYY-MM-DD
          priority: task.priority,
          duration: task.duration,
        })),
        currentSchedule: "User is generally free on weekdays after 5 PM and on weekends.",
      };
      const result = await getSmartScheduleSuggestions(input);
      setSuggestions(result);
    } catch (error) {
      console.error('AI scheduling failed:', error);
      toast({
        variant: 'destructive',
        title: 'Error Generating Schedule',
        description:
          'There was a problem communicating with the AI. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <PageHeader title="Smart Scheduler" />
      <Card>
        <CardHeader>
          <CardTitle>Get AI-Powered Suggestions</CardTitle>
          <CardDescription>
            Let our AI assistant analyze your uncompleted tasks and suggest an
            optimal schedule to help you stay on track.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-sm text-muted-foreground">
                Based on your {tasks.length} pending tasks, the AI will consider deadlines, priorities, and task durations to create a balanced plan.
            </p>
        </CardContent>
        <CardFooter>
          <Button onClick={handleGenerate} disabled={isLoading}>
            <Sparkles className="mr-2 size-4" />
            {isLoading ? 'Generating...' : 'Generate Schedule'}
          </Button>
        </CardFooter>
      </Card>

      {isLoading && (
         <Card>
            <CardHeader>
                <Skeleton className="h-6 w-1/2" />
            </CardHeader>
            <CardContent className="space-y-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
            </CardContent>
         </Card>
      )}

      {suggestions && (
        <Card>
          <CardHeader>
            <CardTitle>Suggested Schedule</CardTitle>
            <CardDescription>
              Here are the AI's recommendations. You can use this to update
              your tasks manually.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Task</TableHead>
                  <TableHead>Suggested Time</TableHead>
                  <TableHead>Reasoning</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {suggestions.suggestions.map((suggestion, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">
                      {suggestion.taskDescription}
                    </TableCell>
                    <TableCell>{suggestion.suggestedTime}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {suggestion.reasoning}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
