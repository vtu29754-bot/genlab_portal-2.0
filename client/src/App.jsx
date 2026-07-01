import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import DonatePage from "./pages/DonatePage.jsx";
import SuccessPage from "./pages/SuccessPage.jsx";
import FailurePage from "./pages/FailurePage.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/donate" element={<DonatePage />} />
      <Route path="/success" element={<SuccessPage />} />
      <Route path="/failure" element={<FailurePage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="/about" element={<AboutPage />} />
    </Routes>
  );
}