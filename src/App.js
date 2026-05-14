import { useApp } from "./context/AppContext";
import { G, theme, globalCSS } from "./styles/theme";
import { Toast } from "./components/UI";
import Sidebar from "./components/Sidebar";
// Screens
import LoginScreen        from "./screens/LoginScreen";
import DashboardScreen    from "./screens/DashboardScreen";
import AnalyticsScreen    from "./screens/AnalyticsScreen";
import CardsScreen        from "./screens/CardsScreen";
import NotificationsScreen from "./screens/NotificationsScreen";
import SendMoneyScreen    from "./screens/SendMoneyScreen";
import SettingsScreen     from "./screens/SettingsScreen";
function AppLayout({ children }) {
 return (
<div style={{ display:"flex", minHeight:"100vh", background:G.bg }}>
<Sidebar />
<main style={{ flex:1, overflowY:"auto", height:"100vh" }}>
       {children}
</main>
</div>
 );
}
export default function App() {
 const { user, screen, toast } = useApp();
 if (!user) return (
<>
<style>{globalCSS}</style>
<LoginScreen />
     {toast && <Toast msg={toast.msg} type={toast.type} />}
</>
 );
 const SCREENS = {
   dashboard:     <DashboardScreen    />,
   analytics:     <AnalyticsScreen    />,
   cards:         <CardsScreen        />,
   notifications: <NotificationsScreen />,
   sendmoney:     <SendMoneyScreen    />,
   settings:      <SettingsScreen     />,
 };
 return (
<>
<style>{globalCSS}</style>
<AppLayout>
<div key={screen} className="fade-up">
         {SCREENS[screen] || <DashboardScreen />}
</div>
</AppLayout>
     {toast && <Toast msg={toast.msg} type={toast.type} />}
</>
 );
};