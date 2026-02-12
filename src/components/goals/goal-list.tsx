import type { Goal } from '@/lib/types';
import { GoalCard } from './goal-card';

interface GoalListProps {
  goals: Goal[];
}

export function GoalList({ goals }: GoalListProps) {
  if (goals.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center mt-8">
        <h2 className="text-xl font-semibold">No Goals Yet</h2>
        <p className="text-muted-foreground mt-2">Create your first savings goal to get started.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {goals.map((goal) => (
        <GoalCard key={goal.id} goal={goal} />
      ))}
    </div>
  );
}
