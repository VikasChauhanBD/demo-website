import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

// Components
import Navbar from "./components/comman/navbar/Navbar";
import ContextCursor from "./components/comman/contextCursor/ContextCursor";
import Footer from "./components/comman/footer/Footer";
import ScrollToTop from "./hooks/ScrollToTop";

// Pages
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ClinicPage from "./pages/ClinicPage";
import InitiativesPage from "./pages/InitiativesPage";
import MentorsPage from "./pages/MentorsPage";
import StudentsPage from "./pages/StudentsPage";
import GalleryPage from "./pages/GalleryPage";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <ScrollToTop />

      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/clinic" element={<ClinicPage />} />
        <Route path="/initiatives" element={<InitiativesPage />} />
        <Route path="/mentors" element={<MentorsPage />} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
      </Routes>

      <Footer />
      <ContextCursor />
    </BrowserRouter>
  );
}
