import React, { createContext, useState } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [totalLikes, setTotalLikes] = useState(0);

  const incrementTotalLikes = () => setTotalLikes(prev => prev + 1);
  const decrementTotalLikes = () => setTotalLikes(prev => prev - 1);

  return (
    <ThemeContext.Provider value={{ totalLikes, incrementTotalLikes, decrementTotalLikes }}>
      {children}
    </ThemeContext.Provider>
  );
};