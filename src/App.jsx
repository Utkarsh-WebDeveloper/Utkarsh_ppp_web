import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Works from "./pages/Works";
import About from "./pages/About";
import Blogs from "./pages/Blogs";
import LifeAtPPP from "./pages/LifeAtPPP";
import ContactUs from "./pages/ContactUs";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/works" element={<Works />} />
        <Route path="/about" element={<About />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/lifeatppp" element={<LifeAtPPP />} />
        <Route path="/contactus" element={<ContactUs />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;