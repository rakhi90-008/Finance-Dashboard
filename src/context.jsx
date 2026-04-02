
import { createContext, useContext, useState, useEffect } from "react";
import { transactions as initial } from "./data";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("tx");
    return saved ? JSON.parse(saved) : initial;
  });

  const [role, setRole] = useState("viewer");
  const [filter, setFilter] = useState("");

  useEffect(() => {
    localStorage.setItem("tx", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <AppContext.Provider value={{ transactions, setTransactions, role, setRole, filter, setFilter }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
