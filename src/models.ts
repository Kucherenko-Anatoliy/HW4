// ─── Статус та пріоритет ───────────────────────────────────────────────────────

/** Статус задачі — enum. */
export enum TaskStatus {
  Todo = 'todo',
  InProgress = 'in-progress',
  Done = 'done',
  Archived = 'archived',
}

/** Пріоритет задачі — string literal union type. */
export type TaskPriority = 'low' | 'medium' | 'high';

// ─── Модель задачі ───────────────────────────────────────────────────────────

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  createdAt: Date;
  completedAt?: Date;
}

// ─── Допоміжні типи ────────────────────────────────────────────────────────────

/**
 * Дані для створення задачі. Службові поля (id, createdAt, completedAt)
 * генеруються автоматично, тому виключені через Omit.
 */
export type NewTaskInput = Omit<Task, 'id' | 'createdAt' | 'completedAt'>;

/**
 * Частковий тип для оновлення: дозволено змінювати лише вибрані поля,
 * і всі вони опціональні (Partial + Pick).
 */
export type TaskPatch = Partial<Pick<Task, 'title' | 'description' | 'status' | 'priority'>>;
