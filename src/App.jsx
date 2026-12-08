import "./App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Toaster } from "sonner";
import { Navbar } from "./components/comman/navbar/Navbar";
import { Footer } from "./components/comman/footer/Footer";
import { SmoothScroll } from "./hooks/ScrollToTop";
import Home from "./pages/HomePage";
import About from "./pages/AboutPage";
import Clinic from "./pages/ClinicPage";
import Odd from "./pages/InitiativesPage";
import ExperienceCentre from "./pages/ExperienceCentrePage";
import EConceptual from "./pages/EConceptualPage";
import CoreBTR from "./pages/CoreBTRPage";
import Pharmacology from "./pages/PharmacologyPage";
import Students from "./pages/StudentsPage";
import Gallery from "./pages/GalleryPage";
import Contact from "./pages/ContactPage";

const EASE = [0.16, 1, 0.3, 1];

const Wipe = () => {
  const { pathname } = useLocation();
  return (
    <motion.div
      key={pathname}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] origin-top bg-[#0E1A24]"
      initial={{ scaleY: 1 }}
      animate={{ scaleY: 0 }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <div className="axis-grad absolute bottom-0 h-[3px] w-full" />
    </motion.div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <div className="grain">
        <SmoothScroll />
        <Wipe />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/vidya-jeevan-clinic" element={<Clinic />} />
            <Route path="/odd" element={<Odd />} />
            <Route
              path="/vidya-jeevan-experience-centre"
              element={<ExperienceCentre />}
            />
            <Route path="/econceptual" element={<EConceptual />} />
            <Route path="/corebtr" element={<CoreBTR />} />
            <Route path="/pharmacology-by-dr-grg" element={<Pharmacology />} />
            <Route path="/students" element={<Students />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
        <Toaster
          position="bottom-left"
          theme="dark"
          toastOptions={{
            style: {
              borderRadius: 0,
              background: "#0E1A24",
              color: "#fff",
              border: "1px solid #00B4F0",
            },
          }}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
