export class BaseRepository {
  constructor(store, entityKey) {
    this.store = store;
    this.entityKey = entityKey;
  }

  all() {
    return this.store.read()[this.entityKey];
  }

  findById(id) {
    return this.all().find((item) => item.id === id) || null;
  }

  create(entity) {
    this.store.update((db) => {
      db[this.entityKey].push(entity);
      return db;
    });
    return entity;
  }

  update(id, mutator) {
    let updated = null;

    this.store.update((db) => {
      db[this.entityKey] = db[this.entityKey].map((item) => {
        if (item.id !== id) {
          return item;
        }
        updated = { ...item, ...mutator(item) };
        return updated;
      });
      return db;
    });

    return updated;
  }

  delete(id) {
    let removed = null;

    this.store.update((db) => {
      const current = db[this.entityKey];
      removed = current.find((item) => item.id === id) || null;
      db[this.entityKey] = current.filter((item) => item.id !== id);
      return db;
    });

    return removed;
  }
}
