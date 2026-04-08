import { factories } from './idFactory.js';
import { eventBus } from './eventBus.js';

const supportedTypes = ['pomodoro', 'deep-work', 'review', 'lecture'];

export class SessionService {
  constructor(sessionRepository, subjectRepository) {
    this.sessionRepository = sessionRepository;
    this.subjectRepository = subjectRepository;
  }

  list() {
    return this.sessionRepository.all();
  }

  create(payload) {
    const session = {
      id: factories.session.create(),
      subjectId: payload.subjectId || '',
      type: payload.type || 'pomodoro',
      startedAt: payload.startedAt || new Date().toISOString(),
      finishedAt: payload.finishedAt || new Date().toISOString(),
      durationMinutes: Number(payload.durationMinutes || 25)
    };

    this.validate(session);
    const created = this.sessionRepository.create(session);
    eventBus.publish('session:created', created);
    return created;
  }

  validate(session) {
    if (!supportedTypes.includes(session.type)) {
      throw new Error('Недійсний тип навчальної сесії.');
    }

    if (session.subjectId && !this.subjectRepository.findById(session.subjectId)) {
      throw new Error('Неможливо створити сесію для неіснуючого предмета.');
    }

    if (session.durationMinutes <= 0) {
      throw new Error('Тривалість сесії має бути більшою за 0.');
    }
  }
}
