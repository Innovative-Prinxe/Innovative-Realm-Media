// Stand-in for `@appdeploy/client`, which AppDeploy injects at runtime and does
// not publish to npm. vite.config.ts aliases it in for builds outside AppDeploy.
// Published content is read from the AppDeploy backend; admin sessions only exist
// on AppDeploy, so signing in continues on the AppDeploy-hosted dashboard.
const API_URL = 'https://api-v2.appdeploy.ai/app/innovative-realm-media-6bew81';
const ADMIN_URL =
  'https://innovative-realm-media-6bew81.v2.appdeploy.ai/#/admin';

export const api = {
  async get(path) {
    const response = await fetch(API_URL + path);
    if (!response.ok) throw new Error(`Request failed (${response.status})`);
    return { data: await response.json() };
  },
};

export const auth = {
  async getUser() {
    return null;
  },
  async signInWithRedirect() {
    window.location.assign(ADMIN_URL);
  },
};
