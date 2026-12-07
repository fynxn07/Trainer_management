const ACCESS = 'tms_access';
const REFRESH = 'tms_refresh';
const USER = 'tms_user';

export const tokenStore = {
  getAccess: () => sessionStorage.getItem(ACCESS),

  getRefresh: () => sessionStorage.getItem(REFRESH),

  setTokens({ access, refresh }) {
    if (access) sessionStorage.setItem(ACCESS, access);
    if (refresh) sessionStorage.setItem(REFRESH, refresh);
  },

  getUser() {
    try {
      return JSON.parse(sessionStorage.getItem(USER));
    } catch {
      return null;
    }
  },

  setUser: (user) =>
    sessionStorage.setItem(USER, JSON.stringify(user)),

  clear() {
    [ACCESS, REFRESH, USER].forEach((key) =>
      sessionStorage.removeItem(key)
    );
  },
};