import { Task, TaskStatus, TaskPriority } from './models';

// ─── Generic-пошук за id ────────────────────────────────────────────────────────

/**
 * Знаходить елемент за числовим полем `id` у будь-якому типізованому масиві.
 * Повертає undefined, якщо збігу немає.
 */
export function findById<T extends { id: number }>(items: readonly T[], id: number): T | undefined {
  return items.find((item) => item.id === id);
}

// ─── Type guard ──────────────────────────────────────────────────────────────

const STATUSES: readonly string[] = Object.values(TaskStatus);
const PRIORITIES: readonly TaskPriority[] = ['low', 'medium', 'high'];

/** Звужує невідоме значення до типу Task, перевіряючи всі обов'язкові поля. */
export function isTask(value: unknown): value is Task {
  if (typeof value !== 'object' || value === null) return false;

  const t = value as Record<string, unknown>;

  return (
    typeof t['id'] === 'number' &&
    typeof t['title'] === 'string' &&
    typeof t['description'] === 'string' &&
    typeof t['status'] === 'string' &&
    STATUSES.includes(t['status']) &&
    typeof t['priority'] === 'string' &&
    PRIORITIES.includes(t['priority'] as TaskPriority) &&
    t['createdAt'] instanceof Date &&
    (t['completedAt'] === undefined || t['completedAt'] instanceof Date)
  );
}
