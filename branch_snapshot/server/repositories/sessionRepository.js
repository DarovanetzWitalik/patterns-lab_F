import { BaseRepository } from './baseRepository.js';

export class SessionRepository extends BaseRepository {
  constructor(store) {
    super(store, 'sessions');
  }
}
