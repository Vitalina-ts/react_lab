import { Route, Routes } from "react-router";
import AppLayout from "./components/AppLayout.jsx";
import RequireAuth from "./auth/RequireAuth.jsx";
import HomePage from "./pages/HomePage.jsx";
import TrafficLightPage from "./pages/TrafficLightPage.jsx";
import StatsPage from "./pages/StatsPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import ControlPage from "./pages/ControlPage.jsx";
import F1TrafficLightPage from "./pages/F1TrafficLightPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/traffic-light" element={<TrafficLightPage />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route element={<RequireAuth />}>
          <Route path="/f1-traffic-light" element={<F1TrafficLightPage />} />
          <Route path="/control" element={<ControlPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
