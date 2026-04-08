import { BaseRepository } from './baseRepository.js';

export class TaskRepository extends BaseRepository {
  constructor(store) {
    super(store, 'tasks');
  }

  findBySubjectId(subjectId) {
    return this.all().filter((item) => item.subjectId === subjectId);
  }
}
