import { BrowserRouter, Routes, Route } from "react-router-dom";


// Import your pages (you will create these)
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/AdminLogin";

import AdminRegister from "./pages/AdminRegister";
import CustomerLogin from "./pages/CustomerLogin";
import CustomerRegister from "./pages/CustomerRegister";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Feedback from "./pages/Feedback";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div style={{ marginTop: "90px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/Customer-login" element={<CustomerLogin />} />
          <Route path="/admin-register" element={<AdminRegister />} />
          <Route path="/Customer-register" element={<CustomerRegister />} />
          <Route path="/feedback" element={<Feedback/>} />
        </Routes>
        <Footer/>
      </div>
    </BrowserRouter>
  );
}

export default App;