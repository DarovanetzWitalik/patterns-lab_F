import http from 'http';
import path from 'path';
import { config } from './config.js';
import { JsonStore } from './storage/jsonStore.js';
import { Router } from './core/router.js';
import { notFound, fail, sendFile } from './core/response.js';
import { getQueryParams } from './core/request.js';

import { SubjectRepository } from './repositories/subjectRepository.js';
import { TaskRepository } from './repositories/taskRepository.js';
import { NoteRepository } from './repositories/noteRepository.js';
import { SessionRepository } from './repositories/sessionRepository.js';
import { SettingRepository } from './repositories/settingRepository.js';

import { SubjectService } from './services/subjectService.js';
import { TaskService } from './services/taskService.js';
import { NoteService } from './services/noteService.js';
import { SessionService } from './services/sessionService.js';
import { SettingsService } from './services/settingsService.js';
import { DashboardService } from './services/dashboardService.js';

import { createDashboardController } from './controllers/dashboardController.js';
import { createSubjectController } from './controllers/subjectController.js';
import { createTaskController } from './controllers/taskController.js';
import { createNoteController } from './controllers/noteController.js';
import { createSessionController } from './controllers/sessionController.js';
import { createSettingController } from './controllers/settingController.js';

const store = new JsonStore();
const router = new Router();

const subjectRepository = new SubjectRepository(store);
const taskRepository = new TaskRepository(store);
const noteRepository = new NoteRepository(store);
const sessionRepository = new SessionRepository(store);
const settingRepository = new SettingRepository(store);

const subjectService = new SubjectService(subjectRepository);
const taskService = new TaskService(taskRepository, subjectRepository);
const noteService = new NoteService(noteRepository, subjectRepository);
const sessionService = new SessionService(sessionRepository, subjectRepository);
const settingsService = new SettingsService(settingRepository);
const dashboardService = new DashboardService(subjectRepository, taskRepository, noteRepository, sessionRepository);

const dashboardController = createDashboardController(dashboardService);
const subjectController = createSubjectController(subjectService);
const taskController = createTaskController(taskService);
const noteController = createNoteController(noteService);
const sessionController = createSessionController(sessionService);
const settingController = createSettingController(settingsService);

router
  .register('GET', '/api/dashboard', dashboardController.getOverview)
  .register('GET', '/api/subjects', subjectController.list)
  .register('POST', '/api/subjects', subjectController.create)
  .register('GET', '/api/tasks', taskController.list)
  .register('POST', '/api/tasks', taskController.create)
  .register('GET', '/api/notes', noteController.list)
  .register('POST', '/api/notes', noteController.create)
  .register('GET', '/api/sessions', sessionController.list)
  .register('POST', '/api/sessions', sessionController.create)
  .register('GET', '/api/settings', settingController.get)
  .register('PUT', '/api/settings', settingController.update);

const entityRoutes = [
  { prefix: '/api/subjects/', controller: subjectController },
  { prefix: '/api/tasks/', controller: taskController },
  { prefix: '/api/notes/', controller: noteController }
];

function resolveEntityRoute(method, pathname) {
  const definition = entityRoutes.find((item) => pathname.startsWith(item.prefix));

  if (!definition) {
    return null;
  }

  const id = pathname.replace(definition.prefix, '');

  if (!id) {
    return null;
  }

  if (method === 'PUT') {
    return { handler: definition.controller.update, params: { id } };
  }

  if (method === 'DELETE') {
    return { handler: definition.controller.delete, params: { id } };
  }

  return null;
}

function serveStatic(res, pathname) {
  const safePath = pathname === '/'
    ? '/index.html'
    : pathname;

  const filePath = path.join(config.publicDir, safePath);
  sendFile(res, filePath);
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;
    const query = getQueryParams(url);

    const directMatch = router.match(req.method, pathname);

    if (directMatch) {
      await directMatch.handler(req, res, query);
      return;
    }

    const entityMatch = resolveEntityRoute(req.method, pathname);

    if (entityMatch) {
      await entityMatch.handler(req, res, entityMatch.params);
      return;
    }

    if (pathname.startsWith('/api/')) {
      notFound(res);
      return;
    }

    serveStatic(res, pathname);
  } catch (error) {
    fail(res, error);
  }
});

server.listen(config.port, config.host, () => {
  console.log(`${config.appName} started at http://${config.host}:${config.port}`);
});
