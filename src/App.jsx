import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/comman/navbar/Navbar";
import ContextCursor from "./components/comman/contextCursor/ContextCursor";
import Footer from "./components/comman/footer/Footer";
import ScrollToTop from "./hooks/ScrollToTop";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ClinicPage from "./pages/ClinicPage";
import InitiativesPage from "./pages/InitiativesPage";
import MentorsPage from "./pages/MentorsPage";
import StudentsPage from "./pages/StudentsPage";
import GalleryPage from "./pages/GalleryPage";

const pages = [
  { path: "/", label: "Home", Component: HomePage, published: true },
  {
    path: "/about",
    label: "About Dr. Apurv Mehra",
    navigationLabel: "About",
    Component: AboutPage,
    published: true,
  },
  { path: "/clinic", label: "Vidya Jeevan Clinic", Component: ClinicPage, published: true },
  {
    path: "/initiatives",
    label: "His Initiatives",
    Component: InitiativesPage,
  },
  {
    path: "/mentors",
    label: "His Inspirations / Mentors",
    Component: MentorsPage,
  },
  { path: "/students", label: "Students", Component: StudentsPage },
  { path: "/gallery", label: "Gallery", Component: GalleryPage },
];

export default function App() {
  return (
    <BrowserRouter>
      <Navbar pages={pages} />
      <ScrollToTop />
      <main>
        <Routes>
          {pages.map(({ path, Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
        </Routes>
      </main>
      <Footer pages={pages} />
      <ContextCursor />
    </BrowserRouter>
  );
}
