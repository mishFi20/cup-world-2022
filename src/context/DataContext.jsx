import { createContext, useContext, useState } from "react";

const DataContext = createContext();

export function DataProvider({ children }) {
  const [cache, setCache] = useState({});

  function saveData(key, data) {
    setCache((prevCache) => ({
      ...prevCache,
      [key]: data,
    }));
  }
// hace disponible los datos para todos los componentes hijos
  return (
    <DataContext.Provider value={{ cache, saveData }}> 
      {children}
    </DataContext.Provider>
  );
}

export function useDataContext() {
  return useContext(DataContext);
}