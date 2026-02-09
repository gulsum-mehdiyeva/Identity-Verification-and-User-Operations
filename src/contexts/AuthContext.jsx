import React, { createContext, useState } from 'react';
import axios from 'axios';
import useLocalStorage from '../hooks/useLocalStorage';
import { useHistory } from 'react-router-dom';
export const AuthContext = createContext();

export function AuthContextProvider({ children }) {
  const history = useHistory();
  const [authUserInfo, setAuthUserInfo] = useLocalStorage('s11d2', null);
  const isLoggedIn = !!authUserInfo?.token;
  const loginPost = async (username, password) => {
    try {
      const response = await axios.post(
        'https://nextgen-project.onrender.com/api/s11d2/login',
        { username, password }
      );
      setAuthUserInfo(response.data);
      history.push('/friends');
    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    setAuthUserInfo(null);
    history.push('/login');
  };

  return (
    <AuthContext.Provider
      value={{ authUserInfo, isLoggedIn, loginPost, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
