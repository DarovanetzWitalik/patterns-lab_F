import { BaseRepository } from './baseRepository.js';

export class SubjectRepository extends BaseRepository {
  constructor(store) {
    super(store, 'subjects');
  }
}
