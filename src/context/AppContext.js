import { createContext, useContext, useState } from "react";
import { NOTIFICATIONS } from "../data/mockData";
const AppContext = createContext(null);
export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [screen, setScreen] = useState("login"); // login | dashboard | analytics | cards | notifications | sendmoney | settings
  const [notifications, setNotifs] = useState(NOTIFICATIONS);
  const [toast, setToast] = useState(null);
  const [activeCard, setActiveCard] = useState(0);
  const login = (u) => {
    setUser(u);
    setScreen("dashboard");
  };
  const logout = () => {
    setUser(null);
    setScreen("login");
  };
  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };
  const markAllRead = () =>
    setNotifs((n) => n.map((x) => ({ ...x, read: true })));
  const markRead = (id) =>
    setNotifs((n) => n.map((x) => (x.id === id ? { ...x, read: true } : x)));
  const unreadCount = notifications.filter((n) => !n.read).length;
  return (
    <AppContext.Provider
      value={{
        user,
        login,
        logout,
        screen,
        setScreen,
        notifications,
        markAllRead,
        markRead,
        unreadCount,
        toast,
        showToast,
        activeCard,
        setActiveCard,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
export const useApp = () => useContext(AppContext);
