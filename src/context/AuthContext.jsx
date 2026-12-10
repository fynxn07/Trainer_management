import {createContext,useCallback,useContext, useEffect,useMemo,useState,} from 'react';

import { authApi } from '@/api/auth';
import { tokenStore } from '@/utils/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() =>
    tokenStore.getAccess() ? tokenStore.getUser() : null
  );

  const login = useCallback(async (username, password) => {
    const data = await authApi.login(username, password);

    if (!data.user || !data.user.role) {
      throw new Error('User role was not returned by the server.');
    }

    tokenStore.setTokens(data);
    tokenStore.setUser(data.user);

    setUser(data.user);
  }, []);

  const logout = useCallback(async () => {
    try {
      await authApi.logout(tokenStore.getRefresh());
    } catch {
      // Token may already be invalid.
    }

    tokenStore.clear();
    setUser(null);
  }, []);

  useEffect(() => {
    const onForcedLogout = () => {
      tokenStore.clear();
      setUser(null);
    };

    window.addEventListener('auth:logout', onForcedLogout);

    return () =>
      window.removeEventListener('auth:logout', onForcedLogout);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      isAdmin: user?.role === 'ADMIN',
      isHead: user?.role === 'HEAD',
      login,
      logout,
    }),
    [user, login, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return ctx;
};