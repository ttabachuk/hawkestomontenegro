import { HashRouter, Routes, Route } from "react-router-dom";

import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { OurBeliefs } from "./pages/OurBeliefs";
import { Contact } from "./pages/Contact";
import { Give } from "./pages/Give";

function App() {
  return (
    <HashRouter>
      <Navbar />

      <main className="pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/our-beliefs" element={<OurBeliefs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/give" element={<Give />} />
        </Routes>
      </main>

      <Footer />
    </HashRouter>
  );
}

export default App;

