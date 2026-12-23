import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header, Footer } from "./components/common/Header";
import { PrivacyNotice } from "./components/common/PrivacyNotice";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Coverage from "./pages/Coverage";
import Track from "./pages/Track";
import Quote from "./pages/Quote";
import Careers from "./pages/Careers";
import Apply from "./pages/Apply";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/coverage" element={<Coverage />} />
          <Route path="/track" element={<Track />} />
          <Route path="/quote" element={<Quote />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <PrivacyNotice />
    </BrowserRouter>
  );
}
