import { BaseRepository } from './baseRepository.js';

export class NoteRepository extends BaseRepository {
  constructor(store) {
    super(store, 'notes');
  }

  search(query) {
    const normalized = String(query || '').trim().toLowerCase();

    return this.all().filter((note) => {
      return note.title.toLowerCase().includes(normalized)
        || note.content.toLowerCase().includes(normalized);
    });
  }
}
