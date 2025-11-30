import React from "react";
import bg from "../assets/vannila.png";

function About() {
  return (
    <section className="relative py-24 px-6 overflow-hidden">
      
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bg})`, filter: "blur(10px)" }}
      ></div>

      <div className="absolute inset-0 bg-gradient-to-b from-pink-200/40 to-white/60"></div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        
     <h2 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-sm">
  About Us
</h2>

        <div className="w-32 h-1 bg-pink-400 mx-auto mt-4 rounded-full shadow-[0_0_15px_#ff4f9e]"></div>

        <p className="text-xl md:text-2xl text-gray-800 font-light leading-relaxed max-w-3xl mx-auto mt-10">
          Welcome to <span className="text-pink-600 font-semibold">Grace Of Earth</span>, 
          where beauty meets purity. We believe that true radiance comes from 
          embracing the power of nature.
        </p>

        <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto mt-6">
        Our products are 100% chemical-free, made without silicones (SLS), 
        and lovingly handmade in Lebanon. Every item is crafted to bring out your natural glow using clean,
         skin-loving ingredients that nourish, hydrate, and rejuvenate. From refreshing body mists to luxurious candles, vegan soaps, and creamy lotions, everything is designed to elevate your daily self-care ritual.
        </p>

        <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto mt-8">
          Glow Starts is more than a brand—it's a lifestyle of softness, 
          self-love, and natural beauty. Let your glow shine from the inside out.
        </p>

        

      </div>
    </section>
  );
}

export default About;
