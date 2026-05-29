# Менеджер задач — TypeScript

Консольний застосунок для керування списком задач. Наголос — на типобезпеці: типи, інтерфейси, generics, utility types, union types, type guards. **Без `any`.**

## Можливості TypeScript

- `interface Task` — модель (`id`, `title`, `description`, `status`, `priority`, `createdAt`, `completedAt?`)
- `enum TaskStatus` — статус задачі
- `type TaskPriority = 'low' | 'medium' | 'high'` — **string literal union type**
- `NewTaskInput = Omit<Task, 'id' | 'createdAt' | 'completedAt'>` — створення (службові поля авто)
- `TaskPatch = Partial<Pick<Task, ...>>` — частковий тип оновлення
- `findById<T extends { id: number }>(...)` — generic-функція пошуку за id
- `isTask(value: unknown): value is Task` — type guard
- `TaskNotFoundError` — обробка оновлення/видалення неіснуючої задачі

## Структура

```
src/
  models.ts        — Task, TaskStatus, TaskPriority, NewTaskInput, TaskPatch
  helpers.ts       — generic findById + type guard isTask
  task-manager.ts  — клас TaskManager (CRUD + фільтри) та помилка
  main.ts          — демонстрація (8 тестових задач)
```

## TaskManager

`getAll` · `add` · `update` · `remove` · `findByStatus` · `findByPriority`

## Запуск

```bash
npm install
npm run build   # tsc → dist/
npm start       # node dist/main.js
```

Демо показує: список усіх задач, додавання, оновлення (статус → `Done` проставляє `completedAt`), видалення, фільтрацію за статусом і пріоритетом та обробку помилок. Скріншоти роботи в терміналі — у каталозі `screenshots/`.
