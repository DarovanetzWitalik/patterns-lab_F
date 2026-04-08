import fs from 'fs';
import { defaultData } from './defaultData.js';
import { config } from '../config.js';

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

export class JsonStore {
  constructor(filePath = config.dbPath) {
    this.filePath = filePath;
    this.ensureDatabase();
  }

  ensureDatabase() {
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify(defaultData, null, 2), 'utf-8');
      return;
    }

    try {
      const raw = fs.readFileSync(this.filePath, 'utf-8');
      const parsed = JSON.parse(raw);
      if (!parsed.subjects || !parsed.tasks || !parsed.notes || !parsed.sessions || !parsed.settings) {
        throw new Error('Database structure is invalid.');
      }
    } catch (error) {
      fs.writeFileSync(this.filePath, JSON.stringify(defaultData, null, 2), 'utf-8');
    }
  }

  read() {
    const raw = fs.readFileSync(this.filePath, 'utf-8');
    return JSON.parse(raw);
  }

  write(data) {
    fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2), 'utf-8');
    return deepClone(data);
  }

  update(mutator) {
    const snapshot = this.read();
    const nextState = mutator(deepClone(snapshot)) || snapshot;
    return this.write(nextState);
  }

  reset() {
    return this.write(defaultData);
  }
}
