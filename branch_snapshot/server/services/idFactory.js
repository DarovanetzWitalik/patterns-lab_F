export class IdFactory {
  constructor(prefix) {
    this.prefix = prefix;
  }

  create() {
    const randomPart = Math.random().toString(36).slice(2, 8);
    return `${this.prefix}_${Date.now().toString(36)}_${randomPart}`;
  }
}

export const factories = {
  subject: new IdFactory('sub'),
  task: new IdFactory('task'),
  note: new IdFactory('note'),
  session: new IdFactory('session')
};
