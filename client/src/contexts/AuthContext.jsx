import { createContext, useContext, useState } from 'react';
import { login, signup } from '../api/authApi';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(
    localStorage.getItem('token')
  );

  const [username, setUsername] = useState(
    localStorage.getItem('username')
  );

  // register a new account
  const registerUser = async (username, password) => {
    return await signup(username, password);
  };

  // login and save the token
  const loginUser = async (username, password) => {
    const data = await login(username, password);

    localStorage.setItem('token', data.token);
    localStorage.setItem('username', data.username);

    setToken(data.token);
    setUsername(data.username);

    return data;
  };

  // logout and remove token
  const logoutUser = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');

    setToken(null);
    setUsername(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        username,
        registerUser,
        loginUser,
        logoutUser,
        isAuthenticated: Boolean(token)
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// easy way to use authentication in components
export const useAuth = () => useContext(AuthContext);