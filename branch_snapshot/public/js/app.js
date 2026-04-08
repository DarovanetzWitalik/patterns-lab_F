import { api } from './api/client.js';
import { store } from './state/store.js';
import { getCurrentRoute, onRouteChange } from './router.js';
import { $ } from './selectors.js';
import { renderSidebar } from './components/layout/sidebar.js';
import { renderHeader } from './components/layout/header.js';
import { openModal } from './components/layout/modal.js';
import { createSubjectForm } from './features/forms/subjectForm.js';
import { createTaskForm } from './features/forms/taskForm.js';
import { createNoteForm } from './features/forms/noteForm.js';
import { renderDashboardPage } from './pages/dashboardPage.js';
import { renderSubjectsPage } from './pages/subjectsPage.js';
import { renderTasksPage } from './pages/tasksPage.js';
import { renderNotesPage } from './pages/notesPage.js';
import { renderTimerPage } from './pages/timerPage.js';
import { renderSettingsPage } from './pages/settingsPage.js';
import { TimerStore } from './features/timer/timerStore.js';

const timerStore = new TimerStore();
let taskFilters = { query: '', status: '' };
let noteQuery = '';

function setUi(partial) {
  store.setState({
    ui: {
      ...store.getState().ui,
      ...partial
    }
  });
}

async function loadAll() {
  try {
    setUi({ loading: true, error: '', success: '' });

    const [settings, subjects, tasks, notes, sessions] = await Promise.all([
      api.getSettings(),
      api.getSubjects(),
      api.getTasks(taskFilters),
      api.getNotes(noteQuery),
      api.getSessions()
    ]);

    timerStore.configure(settings.timerMinutes);

    const dashboard = await api.dashboard(settings.dashboardMode);

    store.setState({
      route: getCurrentRoute(),
      settings,
      subjects,
      tasks,
      notes,
      sessions,
      dashboard
    });

    setUi({ loading: false });
  } catch (error) {
    setUi({ loading: false, error: error.message });
  }
}

function render() {
  const state = store.getState();
  renderSidebar($('#sidebar'));
  renderHeader($('#header'), state.route, state.ui);

  const route = state.route;
  if (route === 'dashboard') {
    renderDashboardPage($('#main-content'), state);
    return;
  }

  if (route === 'subjects') {
    renderSubjectsPage($('#main-content'), state, {
      onCreate: () => showSubjectModal(),
      onDelete: async (subject) => {
        await api.deleteSubject(subject.id);
        setUi({ success: 'Предмет видалено.' });
        await loadAll();
      }
    });
    return;
  }

  if (route === 'tasks') {
    renderTasksPage($('#main-content'), state, {
      onCreate: () => showTaskModal(),
      onSearch: async (query) => {
        taskFilters.query = query;
        await loadAll();
      },
      onFilterStatus: async (status) => {
        taskFilters.status = status;
        await loadAll();
      },
      onStatusChange: async (task, status) => {
        await api.updateTask(task.id, { ...task, status });
        setUi({ success: 'Статус задачі оновлено.' });
        await loadAll();
      },
      onDelete: async (task) => {
        await api.deleteTask(task.id);
        setUi({ success: 'Завдання видалено.' });
        await loadAll();
      }
    });
    return;
  }

  if (route === 'notes') {
    renderNotesPage($('#main-content'), state, {
      onCreate: () => showNoteModal(),
      onSearch: async (query) => {
        noteQuery = query;
        await loadAll();
      },
      onDelete: async (note) => {
        await api.deleteNote(note.id);
        setUi({ success: 'Нотатку видалено.' });
        await loadAll();
      }
    });
    return;
  }

  if (route === 'timer') {
    renderTimerPage($('#main-content'), timerStore.state, state.settings, {
      onToggle: () => timerStore.toggle(),
      onReset: () => timerStore.reset(state.settings?.timerMinutes || 25),
      onSaveSession: async () => {
        await api.createSession({
          subjectId: state.subjects[0]?.id || '',
          type: 'pomodoro',
          startedAt: new Date(Date.now() - ((state.settings?.timerMinutes || 25) * 60000)).toISOString(),
          finishedAt: new Date().toISOString(),
          durationMinutes: state.settings?.timerMinutes || 25
        });
        setUi({ success: 'Навчальну сесію збережено.' });
        await loadAll();
      }
    });
    return;
  }

  if (route === 'settings') {
    renderSettingsPage($('#main-content'), state.settings, {
      onSave: async (payload) => {
        await api.updateSettings(payload);
        setUi({ success: 'Налаштування збережено.' });
        await loadAll();
      }
    });
  }
}

function showSubjectModal() {
  const form = createSubjectForm({}, async (data) => {
    await api.createSubject(data);
    setUi({ success: 'Предмет створено.' });
    $('#modal-root').innerHTML = '';
    await loadAll();
  });

  openModal($('#modal-root'), 'Новий предмет', form);
}

function showTaskModal() {
  const { subjects } = store.getState();
  const form = createTaskForm(subjects, {}, async (data) => {
    await api.createTask(data);
    setUi({ success: 'Завдання створено.' });
    $('#modal-root').innerHTML = '';
    await loadAll();
  });

  openModal($('#modal-root'), 'Нове завдання', form);
}

function showNoteModal() {
  const { subjects } = store.getState();
  const form = createNoteForm(subjects, {}, async (data) => {
    await api.createNote(data);
    setUi({ success: 'Нотатку створено.' });
    $('#modal-root').innerHTML = '';
    await loadAll();
  });

  openModal($('#modal-root'), 'Нова нотатка', form);
}

store.subscribe(render);
timerStore.subscribe(() => render());

onRouteChange((route) => {
  store.setState({ route });
});

await loadAll();
render();
