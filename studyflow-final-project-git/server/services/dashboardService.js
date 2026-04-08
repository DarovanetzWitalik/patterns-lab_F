import { createStats } from './statsStrategy.js';
import { diffInDays } from '../utils/dateUtils.js';

export class DashboardService {
  constructor(subjectRepository, taskRepository, noteRepository, sessionRepository) {
    this.subjectRepository = subjectRepository;
    this.taskRepository = taskRepository;
    this.noteRepository = noteRepository;
    this.sessionRepository = sessionRepository;
  }

  getOverview(mode = 'overview') {
    const subjects = this.subjectRepository.all();
    const tasks = this.taskRepository.all();
    const notes = this.noteRepository.all();
    const sessions = this.sessionRepository.all();

    const upcomingDeadlines = tasks
      .filter((task) => task.dueDate)
      .map((task) => ({
        ...task,
        daysLeft: diffInDays(task.dueDate)
      }))
      .sort((left, right) => left.daysLeft - right.daysLeft)
      .slice(0, 6);

    return {
      stats: createStats(mode, { tasks, subjects, sessions }),
      upcomingDeadlines,
      recentNotes: [...notes]
        .sort((left, right) => new Date(right.updatedAt) - new Date(left.updatedAt))
        .slice(0, 5),
      focusBySubject: subjects.map((subject) => {
        const subjectSessions = sessions.filter((session) => session.subjectId === subject.id);
        const minutes = subjectSessions.reduce((sum, item) => sum + Number(item.durationMinutes || 0), 0);

        return {
          id: subject.id,
          name: subject.name,
          minutes
        };
      })
    };
  }
}
