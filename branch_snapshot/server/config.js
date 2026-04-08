export const config = {
  port: process.env.PORT || 3000,
  host: '127.0.0.1',
  publicDir: new URL('../public/', import.meta.url).pathname,
  dbPath: new URL('./storage/db.json', import.meta.url).pathname,
  appName: 'StudyFlow',
};
