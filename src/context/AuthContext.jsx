import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authApi } from '@/api/auth';
import { tokenStore } from '@/utils/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => (tokenStore.getAccess() ? tokenStore.getUser() : null));

  const login = useCallback(async (username, password) => {
    const tokens = await authApi.login(username, password);
    tokenStore.setTokens(tokens);
    const u = { username };
    tokenStore.setUser(u);
    setUser(u);
  }, []);

  const logout = useCallback(async () => {
    try { await authApi.logout(tokenStore.getRefresh()); } catch { /* token may already be invalid */ }
    tokenStore.clear();
    setUser(null);
  }, []);

  useEffect(() => {
    const onForcedLogout = () => setUser(null);
    window.addEventListener('auth:logout', onForcedLogout);
    return () => window.removeEventListener('auth:logout', onForcedLogout);
  }, []);

  const value = useMemo(() => ({ user, isAuthenticated: !!user, login, logout }), [user, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
