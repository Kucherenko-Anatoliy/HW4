import { TaskStatus, NewTaskInput } from './models';
import { isTask } from './helpers';
import { TaskManager, TaskNotFoundError } from './task-manager';

// ─── Вивід ──────────────────────────────────────────────────────────────────

const LINE = '─'.repeat(62);

function banner(title: string): void {
  console.log(`\n${LINE}\n  ${title}\n${LINE}`);
}

function show(task: unknown): void {
  if (!isTask(task)) {
    console.log('  ⚠ некоректний об’єкт задачі');
    return;
  }
  const done = task.completedAt ? `, завершено ${task.completedAt.toLocaleTimeString('uk-UA')}` : '';
  console.log(
    `  #${task.id}  [${task.status}/${task.priority}]  ${task.title}${done}`,
  );
  console.log(`        ${task.description}`);
}

// ─── Тестові дані (8 задач) ─────────────────────────────────────────────────────

const manager = new TaskManager();

const seeds: NewTaskInput[] = [
  { title: 'Налаштувати проєкт', description: 'Ініціалізувати репозиторій і tsconfig.', status: TaskStatus.Done, priority: 'high' },
  { title: 'Спроєктувати модель Task', description: 'interface + enum + union типи.', status: TaskStatus.Done, priority: 'high' },
  { title: 'Реалізувати TaskManager', description: 'CRUD-операції над списком задач.', status: TaskStatus.InProgress, priority: 'high' },
  { title: 'Додати type guard', description: 'Перевірка isTask для unknown значень.', status: TaskStatus.Todo, priority: 'medium' },
  { title: 'Написати generic-пошук', description: 'findById<T> за полем id.', status: TaskStatus.Todo, priority: 'medium' },
  { title: 'Обробити помилки', description: 'TaskNotFoundError для update/remove.', status: TaskStatus.Todo, priority: 'low' },
  { title: 'Підготувати демо', description: 'Сценарій із додаванням/оновленням/видаленням.', status: TaskStatus.InProgress, priority: 'medium' },
  { title: 'Оформити README', description: 'Опис, запуск та скріншоти.', status: TaskStatus.Todo, priority: 'low' },
];

for (const seed of seeds) manager.add(seed);

// ─── Список усіх задач ──────────────────────────────────────────────────────────

banner('УСІ ЗАДАЧІ (8 шт.)');
manager.getAll().forEach(show);

// ─── Додавання ──────────────────────────────────────────────────────────────────

banner('ДОДАВАННЯ нової задачі');
const created = manager.add({
  title: 'Задеплоїти застосунок',
  description: 'Викотити збірку на сервер.',
  status: TaskStatus.Todo,
  priority: 'high',
});
show(created);
console.log(`  Усього задач: ${manager.getAll().length}`);

// ─── Оновлення ──────────────────────────────────────────────────────────────────

banner('ОНОВЛЕННЯ задачі #4 → статус Done (completedAt проставиться)');
show(manager.update(4, { status: TaskStatus.Done }));

// ─── Видалення ──────────────────────────────────────────────────────────────────

banner('ВИДАЛЕННЯ задачі #6');
manager.remove(6);
console.log('  Задачу #6 видалено.');
console.log(`  Усього задач: ${manager.getAll().length}`);

// ─── Фільтрація ──────────────────────────────────────────────────────────────────

banner('ФІЛЬТР: статус = Todo');
manager.findByStatus(TaskStatus.Todo).forEach(show);

banner('ФІЛЬТР: пріоритет = high');
manager.findByPriority('high').forEach(show);

// ─── Обробка помилок ──────────────────────────────────────────────────────────────

banner('ПОМИЛКИ: операції над неіснуючою задачею');
const tryCatch = (label: string, fn: () => void): void => {
  try {
    fn();
  } catch (err: unknown) {
    if (err instanceof TaskNotFoundError) {
      console.log(`  [${label}] перехоплено ${err.name}: ${err.message}`);
    } else {
      throw err;
    }
  }
};

tryCatch('update', () => manager.update(999, { title: 'Привид' }));
tryCatch('remove', () => manager.remove(999));

console.log(`\n${LINE}\n  Готово.\n${LINE}\n`);
