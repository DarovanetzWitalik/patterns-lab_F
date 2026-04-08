export class Router {
  constructor() {
    this.routes = [];
  }

  register(method, pattern, handler) {
    this.routes.push({ method, pattern, handler });
    return this;
  }

  match(method, pathname) {
    return this.routes.find((route) => {
      if (route.method !== method) {
        return false;
      }

      if (route.pattern instanceof RegExp) {
        return route.pattern.test(pathname);
      }

      return route.pattern === pathname;
    });
  }
}
