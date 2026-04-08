export class SettingRepository {
  constructor(store) {
    this.store = store;
  }

  get() {
    return this.store.read().settings;
  }

  save(nextSettings) {
    this.store.update((db) => {
      db.settings = { ...db.settings, ...nextSettings };
      return db;
    });

    return this.get();
  }
}
