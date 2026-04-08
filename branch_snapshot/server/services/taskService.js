import { factories } from './idFactory.js';
import { eventBus } from './eventBus.js';
import { normalizeText, includesText } from '../utils/fileUtils.js';

const statusList = ['todo', 'in-progress', 'done'];
const priorityList = ['low', 'medium', 'high'];

export class TaskService {
  constructor(taskRepository, subjectRepository) {
    this.taskRepository = taskRepository;
    this.subjectRepository = subjectRepository;
  }

  list(filters = {}) {
    let tasks = this.taskRepository.all();

    if (filters.subjectId) {
      tasks = tasks.filter((task) => task.subjectId === filters.subjectId);
    }

    if (filters.status) {
      tasks = tasks.filter((task) => task.status === filters.status);
    }

    if (filters.priority) {
      tasks = tasks.filter((task) => task.priority === filters.priority);
    }

    if (filters.query) {
      tasks = tasks.filter((task) => {
        return includesText(task.title, filters.query)
          || includesText(task.description, filters.query)
          || (task.tags || []).some((tag) => includesText(tag, filters.query));
      });
    }

    return tasks;
  }

  get(id) {
    return this.taskRepository.findById(id);
  }

  create(payload) {
    const task = {
      id: factories.task.create(),
      subjectId: payload.subjectId || '',
      title: normalizeText(payload.title),
      description: normalizeText(payload.description),
      priority: payload.priority || 'medium',
      status: payload.status || 'todo',
      dueDate: payload.dueDate || '',
      estimate: Number(payload.estimate || 1),
      createdAt: new Date().toISOString(),
      completedAt: null,
      tags: Array.isArray(payload.tags) ? payload.tags.map(normalizeText).filter(Boolean) : []
    };

    this.validate(task);
    const created = this.taskRepository.create(task);
    eventBus.publish('task:created', created);
    return created;
  }

  update(id, payload) {
    const existing = this.get(id);

    if (!existing) {
      throw new Error('Завдання не знайдено.');
    }

    const updated = this.taskRepository.update(id, (current) => {
      const nextStatus = payload.status ?? current.status;
      return {
        subjectId: payload.subjectId ?? current.subjectId,
        title: normalizeText(payload.title ?? current.title),
        description: normalizeText(payload.description ?? current.description),
        priority: payload.priority ?? current.priority,
        status: nextStatus,
        dueDate: payload.dueDate ?? current.dueDate,
        estimate: Number(payload.estimate ?? current.estimate),
        tags: Array.isArray(payload.tags)
          ? payload.tags.map(normalizeText).filter(Boolean)
          : current.tags,
        completedAt: nextStatus === 'done'
          ? current.completedAt || new Date().toISOString()
          : null
      };
    });

    this.validate(updated);
    eventBus.publish('task:updated', updated);
    return updated;
  }

  delete(id) {
    const removed = this.taskRepository.delete(id);

    if (!removed) {
      throw new Error('Завдання не знайдено.');
    }

    eventBus.publish('task:deleted', removed);
    return removed;
  }

  validate(task) {
    if (!task.title) {
      throw new Error('Заголовок завдання є обов’язковим.');
    }

    if (!statusList.includes(task.status)) {
      throw new Error('Недійсний статус завдання.');
    }

    if (!priorityList.includes(task.priority)) {
      throw new Error('Недійсний пріоритет завдання.');
    }

    if (task.subjectId && !this.subjectRepository.findById(task.subjectId)) {
      throw new Error('Неможливо прив’язати завдання до неіснуючого предмета.');
    }

    if (task.estimate < 1 || task.estimate > 40) {
      throw new Error('Оцінка часу повинна бути від 1 до 40 годин.');
    }
  }
}
