import React, { useEffect } from "react";
import Navbar from "../components/navbar.jsx";
import GlassCandleCard from "../components/glasscandlecard.jsx";
import bg from "../assets/glasscandles.jpg"; 
import c1 from "../assets/blue.jpg";
import c2 from "../assets/lavander.jpg";
import c3 from "../assets/grape2.jpg";
import c4 from "../assets/sheriesoud.jpg";
import c5 from "../assets/dark.jpg";
import c6 from "../assets/sweatoud.jpg";
import c7 from "../assets/starwberryg.jpg";
import c8 from "../assets/whitemusk.jpg";

function GlassCandlePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  
   const candles = [
  { id: 1, name: "Blueberry", price: "$12", desc: "Sweet, creamy blueberry bliss.", img: c1 },
  { id: 2, name: "Lavender", price: "$12", desc: "Calming fields of lavender serenity.", img: c2 },
  { id: 3, name: "Grape", price: "$12", desc: "Juicy grapes with a soft floral touch.", img: c3 },
  { id: 4, name: "SheriesOud", price: "$12", desc: "Rich oud with a hint of sherry warmth.", img: c4 },
  { id: 5, name: "Dark", price: "$12", desc: "Bold roasted coffee for cozy nights.", img: c5 },
  { id: 6, name: "Sweet Oud", price: "$12", desc: "Warm musk with a sweet, luxurious touch.", img: c6 },
  { id: 7, name: "Strawberry", price: "$12", desc: "Fresh, juicy strawberries in bloom.", img: c7 },
  { id: 8, name: "White Musk", price: "$12", desc: "Clean, airy musk for serene vibes.", img: c8 },
];

  

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="relative w-full h-screen flex items-center justify-center">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${bg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(8px)",
          }}
        ></div>
        <div className="absolute inset-0 bg-black/40"></div>
        <h1 className="relative text-white text-5xl sm:text-6xl font-bold drop-shadow-lg">
          Glass Candles
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {candles.map((item) => (
          <GlassCandleCard key={item.id} data={item} />
        ))}
      </div>
    </div>
  );
}

export default GlassCandlePage;
