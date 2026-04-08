import { sendJson } from '../core/response.js';

export function createDashboardController(dashboardService) {
  return {
    getOverview(req, res, query) {
      const mode = query.mode || 'overview';
      const payload = dashboardService.getOverview(mode);

      sendJson(res, 200, {
        status: 'ok',
        data: payload
      });
    }
  };
}
