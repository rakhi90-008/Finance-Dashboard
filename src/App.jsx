
import { AppProvider } from "./context";
import Dashboard from "./Dashboard";

export default function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  );
}
