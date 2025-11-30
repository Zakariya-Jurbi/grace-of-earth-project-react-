// src/components/ContactUs.jsx
import React, { useState } from "react";
import { Button, Label, TextInput, Textarea } from "flowbite-react";
import bg from "../assets/vannila.png"; // same background as Home

function ContactUs() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSuccess(false), 4000);
  };

  return (
    <section
      id="contact"
      className="relative w-full py-8 flex items-center justify-center" // reduced padding
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Pinkish blur overlay */}
      <div className="absolute inset-0 bg-pink-500/30 backdrop-blur-lg"></div>

      <div className="relative container mx-auto px-6 md:px-12 text-white max-w-xl">
        <h2 className="text-4xl font-bold mb-12 text-center">Contact Us</h2>

        {success && (
          <div className="mb-4 p-4 bg-green-100 text-green-800 rounded">
            Thank you! Your message has been sent.
          </div>
        )}

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div>
            <Label htmlFor="name" value="Your Name" className="text-white" />
            <TextInput
              id="name"
              name="name"
              placeholder="Name"
              required
              value={form.name}
              onChange={handleChange}
              className="bg-white/30 border-gray-300 text-white placeholder-white focus:ring-pink-400"
            />
          </div>

          <div>
            <Label htmlFor="email" value="Your Email" className="text-white" />
            <TextInput
              id="email"
              name="email"
              type="email"
              placeholder="Email"
              required
              value={form.email}
              onChange={handleChange}
              className="bg-white/30 border-gray-300 text-white placeholder-white focus:ring-pink-400"
            />
          </div>

          <div>
            <Label htmlFor="message" value="Message" className="text-white" />
            <Textarea
              id="message"
              name="message"
              placeholder="Write your message..."
              rows={4}
              value={form.message}
              onChange={handleChange}
              className="bg-white/30 border-gray-300 text-white placeholder-white focus:ring-pink-400"
            />
          </div>

          <Button type="submit" gradientDuoTone="pinkToOrange">
            Send Message
          </Button>
        </form>
      </div>
    </section>
  );
}

export default ContactUs;
