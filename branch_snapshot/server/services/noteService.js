import { factories } from './idFactory.js';
import { eventBus } from './eventBus.js';
import { normalizeText } from '../utils/fileUtils.js';

export class NoteService {
  constructor(noteRepository, subjectRepository) {
    this.noteRepository = noteRepository;
    this.subjectRepository = subjectRepository;
  }

  list(query = '') {
    if (!query) {
      return this.noteRepository.all();
    }

    return this.noteRepository.search(query);
  }

  get(id) {
    return this.noteRepository.findById(id);
  }

  create(payload) {
    const note = {
      id: factories.note.create(),
      subjectId: payload.subjectId || '',
      title: normalizeText(payload.title),
      content: normalizeText(payload.content),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.validate(note);
    const created = this.noteRepository.create(note);
    eventBus.publish('note:created', created);
    return created;
  }

  update(id, payload) {
    const existing = this.get(id);

    if (!existing) {
      throw new Error('Нотатку не знайдено.');
    }

    const updated = this.noteRepository.update(id, (current) => ({
      subjectId: payload.subjectId ?? current.subjectId,
      title: normalizeText(payload.title ?? current.title),
      content: normalizeText(payload.content ?? current.content),
      updatedAt: new Date().toISOString()
    }));

    this.validate(updated);
    eventBus.publish('note:updated', updated);
    return updated;
  }

  delete(id) {
    const removed = this.noteRepository.delete(id);

    if (!removed) {
      throw new Error('Нотатку не знайдено.');
    }

    eventBus.publish('note:deleted', removed);
    return removed;
  }

  validate(note) {
    if (!note.title) {
      throw new Error('Заголовок нотатки є обов’язковим.');
    }

    if (!note.content) {
      throw new Error('Текст нотатки не може бути порожнім.');
    }

    if (note.subjectId && !this.subjectRepository.findById(note.subjectId)) {
      throw new Error('Вказаний предмет для нотатки не існує.');
    }
  }
}
