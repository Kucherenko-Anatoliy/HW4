import { Task, TaskStatus, TaskPriority, NewTaskInput, TaskPatch } from './models';
import { findById } from './helpers';

/** Помилка операцій над неіснуючою задачею. */
export class TaskNotFoundError extends Error {
  constructor(public readonly id: number) {
    super(`Задачу з id ${id} не знайдено.`);
    this.name = 'TaskNotFoundError';
  }
}

/** Типобезпечний менеджер списку задач. */
export class TaskManager {
  private tasks: Task[] = [];
  private nextId = 1;

  /** Усі задачі (лише для читання). */
  getAll(): readonly Task[] {
    return this.tasks;
  }

  /** Додає нову задачу; id та createdAt генеруються автоматично. */
  add(input: NewTaskInput): Task {
    const task: Task = {
      id: this.nextId++,
      title: input.title,
      description: input.description,
      status: input.status,
      priority: input.priority,
      createdAt: new Date(),
    };
    this.tasks.push(task);
    return task;
  }

  /** Оновлює задачу частковим патчем. Кидає TaskNotFoundError, якщо її немає. */
  update(id: number, patch: TaskPatch): Task {
    const task = findById(this.tasks, id);
    if (!task) throw new TaskNotFoundError(id);

    if (patch.title !== undefined) task.title = patch.title;
    if (patch.description !== undefined) task.description = patch.description;
    if (patch.priority !== undefined) task.priority = patch.priority;

    if (patch.status !== undefined) {
      task.status = patch.status;
      if (patch.status === TaskStatus.Done) {
        task.completedAt = new Date();
      } else {
        delete task.completedAt;
      }
    }
    return task;
  }

  /** Видаляє задачу за id. Кидає TaskNotFoundError, якщо її немає. */
  remove(id: number): void {
    const index = this.tasks.findIndex((t) => t.id === id);
    if (index === -1) throw new TaskNotFoundError(id);
    this.tasks.splice(index, 1);
  }

  /** Пошук задач за статусом. */
  findByStatus(status: TaskStatus): Task[] {
    return this.tasks.filter((t) => t.status === status);
  }

  /** Пошук задач за пріоритетом. */
  findByPriority(priority: TaskPriority): Task[] {
    return this.tasks.filter((t) => t.priority === priority);
  }
}
