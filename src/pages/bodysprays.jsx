import React, { useEffect } from "react";
import Navbar from "../components/navbar";
import BodySprayCard from "../components/bodyspraycard";
import bg from "../assets/pic1.jpeg";
import bm1 from "../assets/bmvannila.jpg";
import bm2 from "../assets/bmsheriesoud.jpg";
import bm3 from "../assets/bmhotone.jpg";
import bm4 from "../assets/bmwhitemusk.jpg";
import bm5 from "../assets/bmarabiannight.jpg";
import bm6 from "../assets/bmlastnight.jpg";
import bm7 from "../assets/bmcocovannila.jpg";

function BodySprayPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

 const bodySprays = [
  { id: 1, name: "Pink Vanilla", price: "$18", desc: "Sweet and creamy vanilla with a hint of rosy freshness.", img: bm1 },
  { id: 2, name: "Sheries Oud", price: "$18", desc: "Exquisite floral oud for a soft, elegant aura.", img: bm2 },
  { id: 3, name: "Hot One", price: "$18", desc: "Invigorating, fresh scent to energize your day.", img: bm3 },
  { id: 4, name: "White Musk", price: "$18", desc: "Clean and airy musk with a subtle glow.", img: bm4 },
  { id: 5, name: "Arabian Night", price: "$18", desc: "Rich, warm vanilla with exotic oriental notes.", img: bm5 },
  { id: 6, name: "Last Night", price: "$18", desc: "Delicate floral bouquet with a lingering charm.", img: bm6 },
  { id: 7, name: "Coco Vanilla", price: "$18", desc: "Creamy coconut blended with sweet vanilla warmth.", img: bm7 },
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
          Body Sprays
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {bodySprays.map((spray) => (
          <BodySprayCard key={spray.id} data={spray} />
        ))}
      </div>
    </div>
  );
}

export default BodySprayPage;
