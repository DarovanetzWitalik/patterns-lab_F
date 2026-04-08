import { sendJson } from '../core/response.js';
import { readBody } from '../core/request.js';

export function createTaskController(taskService) {
  return {
    async list(req, res, query) {
      sendJson(res, 200, {
        status: 'ok',
        data: taskService.list(query)
      });
    },

    async create(req, res) {
      const body = await readBody(req);
      const created = taskService.create(body);

      sendJson(res, 201, {
        status: 'ok',
        data: created
      });
    },

    async update(req, res, params) {
      const body = await readBody(req);
      const updated = taskService.update(params.id, body);

      sendJson(res, 200, {
        status: 'ok',
        data: updated
      });
    },

    async delete(req, res, params) {
      const removed = taskService.delete(params.id);

      sendJson(res, 200, {
        status: 'ok',
        data: removed
      });
    }
  };
}
