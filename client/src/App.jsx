import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import PatientSupport from "./pages/PatientSupport";
import VolunteerRegister from "./pages/VolunteerRegister";
import Dashboard from "./pages/Dashboard";

/**
 * Main Application Component
 *
 * Sets up routing for the entire application.
 * Wraps all pages with the Navbar and Footer to ensure consistent layout.
 */
function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        
        {/* Main Content Area */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/patient-support" element={<PatientSupport />} />
            <Route path="/volunteer" element={<VolunteerRegister />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
