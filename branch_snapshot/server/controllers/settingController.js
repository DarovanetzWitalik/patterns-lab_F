import { sendJson } from '../core/response.js';
import { readBody } from '../core/request.js';

export function createSettingController(settingsService) {
  return {
    async get(req, res) {
      sendJson(res, 200, {
        status: 'ok',
        data: settingsService.get()
      });
    },

    async update(req, res) {
      const body = await readBody(req);
      const saved = settingsService.save(body);

      sendJson(res, 200, {
        status: 'ok',
        data: saved
      });
    }
  };
}
