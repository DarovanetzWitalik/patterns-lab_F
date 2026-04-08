export const defaultData = {
  subjects: [
    {
      id: 'sub_math',
      name: 'Математичний аналіз',
      teacher: 'Петренко О.О.',
      room: '210',
      color: '#3b82f6',
      examDate: '2026-05-21',
      progress: 72,
      description: 'Курс з границь, похідних та інтегралів.'
    },
    {
      id: 'sub_prog',
      name: 'Чистий код та патерни',
      teacher: 'Іваненко Т.С.',
      room: '315',
      color: '#10b981',
      examDate: '2026-05-28',
      progress: 48,
      description: 'Практика рефакторингу, архітектури та принципів SOLID.'
    },
    {
      id: 'sub_db',
      name: 'Бази даних',
      teacher: 'Коваленко В.П.',
      room: '118',
      color: '#f59e0b',
      examDate: '2026-05-16',
      progress: 85,
      description: 'Моделювання даних, SQL, транзакції та проєктування схем.'
    }
  ],
  tasks: [
    {
      id: 'task_1',
      subjectId: 'sub_prog',
      title: 'Описати 5 принципів програмування',
      description: 'Заповнити секцію Programming Principles у README.',
      priority: 'high',
      status: 'in-progress',
      dueDate: '2026-04-12',
      estimate: 3,
      createdAt: '2026-04-07T10:10:00.000Z',
      completedAt: null,
      tags: ['README', 'principles']
    },
    {
      id: 'task_2',
      subjectId: 'sub_prog',
      title: 'Додати 3 патерни проєктування',
      description: 'Observer, Repository та Strategy для різних частин системи.',
      priority: 'high',
      status: 'todo',
      dueDate: '2026-04-14',
      estimate: 5,
      createdAt: '2026-04-07T10:15:00.000Z',
      completedAt: null,
      tags: ['patterns', 'architecture']
    },
    {
      id: 'task_3',
      subjectId: 'sub_db',
      title: 'Підготувати SQL-конспект',
      description: 'Повторити JOIN, GROUP BY, VIEW, TRIGGER.',
      priority: 'medium',
      status: 'done',
      dueDate: '2026-04-10',
      estimate: 2,
      createdAt: '2026-04-06T12:00:00.000Z',
      completedAt: '2026-04-06T17:25:00.000Z',
      tags: ['sql', 'revision']
    },
    {
      id: 'task_4',
      subjectId: 'sub_math',
      title: 'Розв’язати 15 задач',
      description: 'Практика по невизначених інтегралах.',
      priority: 'medium',
      status: 'todo',
      dueDate: '2026-04-11',
      estimate: 4,
      createdAt: '2026-04-07T07:00:00.000Z',
      completedAt: null,
      tags: ['practice']
    }
  ],
  notes: [
    {
      id: 'note_1',
      subjectId: 'sub_prog',
      title: 'Ідеї для README',
      content: 'Описати SRP, DRY, KISS, OCP, dependency inversion. Пояснити де саме використано.',
      createdAt: '2026-04-06T15:00:00.000Z',
      updatedAt: '2026-04-06T15:00:00.000Z'
    },
    {
      id: 'note_2',
      subjectId: 'sub_math',
      title: 'План тижня',
      content: 'Пн — теорія, Вт — задачі, Ср — консультація, Чт — повторення, Пт — тест.',
      createdAt: '2026-04-06T16:00:00.000Z',
      updatedAt: '2026-04-06T16:00:00.000Z'
    }
  ],
  sessions: [
    {
      id: 'session_1',
      subjectId: 'sub_prog',
      type: 'pomodoro',
      startedAt: '2026-04-07T08:00:00.000Z',
      finishedAt: '2026-04-07T08:25:00.000Z',
      durationMinutes: 25
    },
    {
      id: 'session_2',
      subjectId: 'sub_db',
      type: 'deep-work',
      startedAt: '2026-04-07T09:00:00.000Z',
      finishedAt: '2026-04-07T10:15:00.000Z',
      durationMinutes: 75
    }
  ],
  settings: {
    theme: 'dark',
    dashboardMode: 'overview',
    timerMinutes: 25,
    breakMinutes: 5,
    longBreakMinutes: 15,
    longBreakEvery: 4,
    showCompletedTasks: true
  }
};
