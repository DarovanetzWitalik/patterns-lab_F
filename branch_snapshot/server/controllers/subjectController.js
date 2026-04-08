import { sendJson } from '../core/response.js';
import { readBody } from '../core/request.js';

export function createSubjectController(subjectService) {
  return {
    async list(req, res) {
      sendJson(res, 200, {
        status: 'ok',
        data: subjectService.list()
      });
    },

    async create(req, res) {
      const body = await readBody(req);
      const created = subjectService.create(body);

      sendJson(res, 201, {
        status: 'ok',
        data: created
      });
    },

    async update(req, res, params) {
      const body = await readBody(req);
      const updated = subjectService.update(params.id, body);

      sendJson(res, 200, {
        status: 'ok',
        data: updated
      });
    },

    async delete(req, res, params) {
      const removed = subjectService.delete(params.id);

      sendJson(res, 200, {
        status: 'ok',
        data: removed
      });
    }
  };
}
