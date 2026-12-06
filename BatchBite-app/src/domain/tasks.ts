/**
 * Kitchen task rules: priority labels, the order tasks are listed in, and the
 * default priority of generated tasks.
 */
import { HOUR } from './time';
import { TASK_PRIORITIES, type ProductionTask, type TaskPriority } from './types';

export const PRIORITY_LABELS: Record<TaskPriority, string> = { high: 'High', medium: 'Medium', low: 'Low' };

export const DEFAULT_TASK_PRIORITY: TaskPriority = 'medium';

const PRIORITY_RANK: Record<TaskPriority, number> = { high: 0, medium: 1, low: 2 };

export function isTaskPriority(value: unknown): value is TaskPriority {
  return typeof value === 'string' && (TASK_PRIORITIES as readonly string[]).includes(value);
}

/**
 * Order for task lists: highest priority first, then the earliest due time
 * (tasks without a due time after those with one), then the oldest task.
 */
export function compareTasks(a: ProductionTask, b: ProductionTask): number {
  const byPriority = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
  if (byPriority !== 0) return byPriority;
  if (a.dueAt && b.dueAt && a.dueAt !== b.dueAt) return a.dueAt.localeCompare(b.dueAt);
  if (a.dueAt && !b.dueAt) return -1;
  if (!a.dueAt && b.dueAt) return 1;
  return a.createdAt.localeCompare(b.createdAt);
}

/** Generated production tasks are High when the batch is collected within a day. */
export function priorityForDue(dueAt: Date, now: Date): TaskPriority {
  return dueAt.getTime() - now.getTime() <= 24 * HOUR ? 'high' : DEFAULT_TASK_PRIORITY;
}
