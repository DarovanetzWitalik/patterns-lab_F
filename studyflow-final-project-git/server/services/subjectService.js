import { factories } from './idFactory.js';
import { eventBus } from './eventBus.js';
import { normalizeText } from '../utils/fileUtils.js';

export class SubjectService {
  constructor(subjectRepository) {
    this.subjectRepository = subjectRepository;
  }

  list() {
    return this.subjectRepository.all();
  }

  get(id) {
    return this.subjectRepository.findById(id);
  }

  create(payload) {
    const subject = {
      id: factories.subject.create(),
      name: normalizeText(payload.name),
      teacher: normalizeText(payload.teacher),
      room: normalizeText(payload.room),
      color: payload.color || '#6366f1',
      examDate: payload.examDate || '',
      progress: Number(payload.progress || 0),
      description: normalizeText(payload.description),
    };

    this.validate(subject);
    const created = this.subjectRepository.create(subject);
    eventBus.publish('subject:created', created);
    return created;
  }

  update(id, payload) {
    const existing = this.get(id);

    if (!existing) {
      throw new Error('Предмет не знайдено.');
    }

    const updated = this.subjectRepository.update(id, () => ({
      name: normalizeText(payload.name ?? existing.name),
      teacher: normalizeText(payload.teacher ?? existing.teacher),
      room: normalizeText(payload.room ?? existing.room),
      color: payload.color ?? existing.color,
      examDate: payload.examDate ?? existing.examDate,
      progress: Number(payload.progress ?? existing.progress),
      description: normalizeText(payload.description ?? existing.description),
    }));

    this.validate(updated);
    eventBus.publish('subject:updated', updated);
    return updated;
  }

  delete(id) {
    const removed = this.subjectRepository.delete(id);

    if (!removed) {
      throw new Error('Предмет не знайдено.');
    }

    eventBus.publish('subject:deleted', removed);
    return removed;
  }

  validate(subject) {
    if (!subject.name) {
      throw new Error('Назва предмета є обов’язковою.');
    }

    if (subject.progress < 0 || subject.progress > 100) {
      throw new Error('Прогрес має бути в межах від 0 до 100.');
    }
  }
}
