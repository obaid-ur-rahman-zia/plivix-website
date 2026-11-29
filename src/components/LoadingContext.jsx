'use client'
import { createContext, useContext, useState } from 'react';

export const LoadingContext = createContext({
  loadingProgress: 0,
  isFullyLoaded: false,
  setLoadingProgress: () => {},
  setIsFullyLoaded: () => {},
});

export const useLoading = () => useContext(LoadingContext);

export const LoadingProvider = ({ children }) => {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isFullyLoaded, setIsFullyLoaded] = useState(false);

  return (
    <LoadingContext.Provider value={{
      loadingProgress,
      isFullyLoaded,
      setLoadingProgress,
      setIsFullyLoaded,
    }}>
      {children}
    </LoadingContext.Provider>
  );
};