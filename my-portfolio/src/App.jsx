import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./pages/Navbar";
import Home from "./pages/Home";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";


function App() {
  return (
    <Router>
      <Navbar /> {/* هادي تبقى فوق جميع الصفحات */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/contact" element={<Contact  />} />
       
      </Routes>
    </Router>
  );
}

export default App;
