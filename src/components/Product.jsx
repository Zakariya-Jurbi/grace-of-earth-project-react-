import React from "react";
import { Link } from "react-router-dom";
import bodymist from "../assets/bmgroup.jpg";
import showergel from "../assets/showergels.jpg";
import Lotion from "../assets/lotions.jpg";
import glasscandlesbox from "../assets/glasscandlesinbox.jpg";
import vegansoaps from "../assets/vegansoaps.jpg";
import buttercreams from "../assets/buttercreams.jpg";
import bg from "../assets/vannila.png"; 

const products = [
  { name: "Body Spray", img: bodymist, link: "/body-spray" },
  { name: "Shower Gel", img: showergel, link: "/shower-gel" },
  { name: "Lotion", img: Lotion, link: "/lotion" },
  { name: "Glass Candle", img: glasscandlesbox, link: "/glass-candle" },
  { name: "Vegan Soaps", img: vegansoaps, link: "/soaps" },
  { name: "Butter Cream", img: buttercreams, link: "/cream-butters" },
];

function Products() {
  return (
    <section className="relative py-16">
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: `url(${bg})`, filter: "blur(8px)" }}
      />
      <div className="absolute inset-0 bg-pink-300/40 z-0"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <h2 className="text-5xl font-extrabold text-center mb-12 text-white">
       Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <Link key={product.name} to={product.link}>
              <div className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-48 object-cover rounded-xl shadow-md"
                />
                <p className="mt-3 text-lg font-medium text-white text-center">
                  {product.name}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;
