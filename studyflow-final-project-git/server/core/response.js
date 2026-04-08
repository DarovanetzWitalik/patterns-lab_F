import path from 'path';
import fs from 'fs';

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon'
};

export function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload, null, 2);
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(body);
}

export function sendText(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(payload);
}

export function sendFile(res, filePath) {
  const extension = path.extname(filePath).toLowerCase();
  const type = contentTypes[extension] || 'application/octet-stream';

  if (!fs.existsSync(filePath)) {
    sendText(res, 404, 'File not found.');
    return;
  }

  res.writeHead(200, { 'Content-Type': type });
  fs.createReadStream(filePath).pipe(res);
}

export function notFound(res) {
  sendJson(res, 404, {
    status: 'error',
    message: 'Route not found.'
  });
}

export function fail(res, error) {
  sendJson(res, 500, {
    status: 'error',
    message: error.message || 'Unexpected server error.'
  });
}
