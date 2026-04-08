import { sendJson } from '../core/response.js';
import { readBody } from '../core/request.js';

export function createSessionController(sessionService) {
  return {
    async list(req, res) {
      sendJson(res, 200, {
        status: 'ok',
        data: sessionService.list()
      });
    },

    async create(req, res) {
      const body = await readBody(req);
      const created = sessionService.create(body);

      sendJson(res, 201, {
        status: 'ok',
        data: created
      });
    }
  };
}
