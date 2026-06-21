import { createContext, useContext, useState, useEffect } from 'react';
import { getMe } from '../api/veritasApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('veritas_token');
    if (token) {
      getMe().then(r => setUser({ username: r.data.username, token }))
        .catch(() => localStorage.removeItem('veritas_token'))
        .finally(() => setLoading(false));
    } else { setLoading(false); }
  }, []);

  const loginUser = (token, username) => {
    localStorage.setItem('veritas_token', token);
    setUser({ username, token });
  };
  const logoutUser = () => {
    localStorage.removeItem('veritas_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
