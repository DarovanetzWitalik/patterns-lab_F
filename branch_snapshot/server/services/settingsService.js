import { eventBus } from './eventBus.js';

export class SettingsService {
  constructor(settingRepository) {
    this.settingRepository = settingRepository;
  }

  get() {
    return this.settingRepository.get();
  }

  save(payload) {
    const nextSettings = {
      theme: payload.theme,
      dashboardMode: payload.dashboardMode,
      timerMinutes: Number(payload.timerMinutes),
      breakMinutes: Number(payload.breakMinutes),
      longBreakMinutes: Number(payload.longBreakMinutes),
      longBreakEvery: Number(payload.longBreakEvery),
      showCompletedTasks: Boolean(payload.showCompletedTasks)
    };

    const filtered = Object.fromEntries(
      Object.entries(nextSettings).filter(([, value]) => {
        return value !== undefined && value !== null && value !== '' && !Number.isNaN(value);
      })
    );

    const saved = this.settingRepository.save(filtered);
    eventBus.publish('settings:updated', saved);
    return saved;
  }
}
