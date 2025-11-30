import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import ShowerGelPage from "./pages/showergel";
import BodySprayPage from "./pages/bodysprays";
import LotionPage from "./pages/lotion";
import GlassCandlePage from "./pages/glasscandle.jsx";
import VeganSoapsPage from "./pages/vegansoaps.jsx";
import CreamButterPage from "./pages/creambutters.jsx";
function App() {
  return (
    <BrowserRouter>
   


<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/body-spray" element={<BodySprayPage />} />
  <Route path="/shower-gel" element={<ShowerGelPage />} />
  <Route path="/lotion" element={<LotionPage />} />
  <Route path="/glass-candle" element={<GlassCandlePage />} />
<Route path="/soaps" element={<VeganSoapsPage />} />
 <Route path="/cream-butters" element={<CreamButterPage />} />
</Routes>
    </BrowserRouter>
  );
}

export default App;
