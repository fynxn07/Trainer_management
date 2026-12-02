const ACCESS = 'tms_access';
const REFRESH = 'tms_refresh';
const USER = 'tms_user';

export const tokenStore = {
  getAccess: () => localStorage.getItem(ACCESS),
  getRefresh: () => localStorage.getItem(REFRESH),
  setTokens({ access, refresh }) {
    if (access) localStorage.setItem(ACCESS, access);
    if (refresh) localStorage.setItem(REFRESH, refresh);
  },
  getUser() {
    try { return JSON.parse(localStorage.getItem(USER)); } catch { return null; }
  },
  setUser: (u) => localStorage.setItem(USER, JSON.stringify(u)),
  clear() {
    [ACCESS, REFRESH, USER].forEach((k) => localStorage.removeItem(k));
  },
};
