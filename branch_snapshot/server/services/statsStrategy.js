function createTaskSummary(tasks) {
  return {
    total: tasks.length,
    todo: tasks.filter((task) => task.status === 'todo').length,
    inProgress: tasks.filter((task) => task.status === 'in-progress').length,
    done: tasks.filter((task) => task.status === 'done').length,
    highPriority: tasks.filter((task) => task.priority === 'high').length
  };
}

function createSubjectSummary(subjects) {
  const averageProgress = subjects.length
    ? Math.round(subjects.reduce((sum, item) => sum + Number(item.progress || 0), 0) / subjects.length)
    : 0;

  return {
    total: subjects.length,
    averageProgress,
    examsSoon: subjects.filter((item) => item.examDate).length
  };
}

function createSessionSummary(sessions) {
  const totalMinutes = sessions.reduce((sum, item) => sum + Number(item.durationMinutes || 0), 0);

  return {
    total: sessions.length,
    totalMinutes,
    averageMinutes: sessions.length ? Math.round(totalMinutes / sessions.length) : 0
  };
}

const strategies = {
  overview: ({ tasks, subjects, sessions }) => ({
    tasks: createTaskSummary(tasks),
    subjects: createSubjectSummary(subjects),
    sessions: createSessionSummary(sessions)
  }),
  productivity: ({ tasks, sessions }) => ({
    completedTasks: tasks.filter((task) => task.status === 'done').length,
    deepWorkMinutes: sessions.reduce((sum, item) => sum + Number(item.durationMinutes || 0), 0),
    completionRate: tasks.length
      ? Math.round((tasks.filter((task) => task.status === 'done').length / tasks.length) * 100)
      : 0
  }),
  deadlines: ({ tasks }) => {
    const deadlineGroups = tasks.reduce((accumulator, task) => {
      const key = task.dueDate || 'unscheduled';
      accumulator[key] = (accumulator[key] || 0) + 1;
      return accumulator;
    }, {});

    return deadlineGroups;
  }
};

export function createStats(mode, context) {
  const strategy = strategies[mode] || strategies.overview;
  return strategy(context);
}
