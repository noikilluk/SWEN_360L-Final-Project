import { StyleSheet, View } from 'react-native';

import { Spacing } from '@/constants/theme';
import type { DbState } from '@/data/schema';
import { PRIORITY_LABELS } from '@/domain/tasks';
import { formatDateTime } from '@/domain/time';
import type { ProductionTask, TaskPriority, TaskStatus, User } from '@/domain/types';
import { useTheme } from '@/state/theme';

import { Badge, type BadgeTone } from './ui/badge';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { AppText } from './ui/text';

export const TASK_LABELS: Record<TaskStatus, string> = { todo: 'To do', in_progress: 'In progress', done: 'Done' };
const TASK_TONES: Record<TaskStatus, BadgeTone> = { todo: 'neutral', in_progress: 'warning', done: 'success' };
export const PRIORITY_TONES: Record<TaskPriority, BadgeTone> = { high: 'danger', medium: 'info', low: 'neutral' };

/** One production task with its priority, status and buttons to move it forward. */
export function TaskCard({
  task,
  state,
  viewer,
  onStatus,
  onAssign,
  onPriority,
  onDelete,
}: {
  task: ProductionTask;
  state: DbState;
  viewer: User;
  onStatus: (status: TaskStatus) => void;
  onAssign?: () => void;
  /** Owners only: opens the priority picker. */
  onPriority?: () => void;
  onDelete?: () => void;
}) {
  const { colors } = useTheme();
  const urgent = task.priority === 'high' && task.status !== 'done';
  const assignee = task.assigneeId ? state.users[task.assigneeId] : undefined;
  const batch = task.batchId ? state.batches[task.batchId] : undefined;
  const product = batch ? state.products[batch.productId] : undefined;
  const canWork = viewer.role === 'owner' || !task.assigneeId || task.assigneeId === viewer.id;
  return (
    <Card
      tone={task.status === 'done' ? 'outline' : 'surface'}
      style={urgent ? [styles.urgent, { borderLeftColor: colors.danger }] : undefined}
      accessibilityLabel={`${task.title}, ${PRIORITY_LABELS[task.priority]} priority, ${TASK_LABELS[task.status]}`}>
      <AppText variant="bodyStrong" style={task.status === 'done' ? styles.done : undefined}>
        {task.title}
      </AppText>
      <View style={styles.row}>
        <Badge label={`${PRIORITY_LABELS[task.priority]} priority`} tone={PRIORITY_TONES[task.priority]} />
        <Badge label={TASK_LABELS[task.status]} tone={TASK_TONES[task.status]} />
      </View>
      {task.details ? (
        <AppText variant="caption" color="textSecondary">
          {task.details}
        </AppText>
      ) : null}
      <AppText variant="small" color="textMuted">
        {assignee ? `Assigned to ${assignee.displayName}` : 'Unassigned'}
        {product ? ` · ${product.name}` : ''}
        {task.dueAt ? ` · due ${formatDateTime(task.dueAt)}` : ''}
      </AppText>
      <View style={styles.actions}>
        {canWork && task.status === 'todo' ? <Button title="Start" size="sm" variant="primary" onPress={() => onStatus('in_progress')} /> : null}
        {canWork && task.status === 'in_progress' ? <Button title="Mark done" size="sm" variant="primary" icon="check" onPress={() => onStatus('done')} /> : null}
        {canWork && task.status === 'done' ? <Button title="Reopen" size="sm" variant="ghost" onPress={() => onStatus('todo')} /> : null}
        {onAssign ? <Button title={assignee ? 'Reassign' : 'Assign'} size="sm" onPress={onAssign} /> : null}
        {onPriority ? <Button title="Priority" size="sm" icon="flag" onPress={onPriority} /> : null}
        {onDelete ? <Button title="Delete" size="sm" variant="ghost" onPress={onDelete} /> : null}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: Spacing.two },
  urgent: { borderLeftWidth: 4 },
  done: { textDecorationLine: 'line-through' },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two, marginTop: Spacing.one },
});
