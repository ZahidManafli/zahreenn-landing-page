import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { FaHome, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function ContactLay() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Gmail compose link
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=zahreenncms@gmail.com&su=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Ad: ${formData.name}\nEmail: ${formData.email}\n\nMesaj:\n${formData.message}`
    )}`;

    window.open(gmailUrl, "_blank");
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Google Map */}
      <div className="w-full h-64">
        <iframe
          title="map"
          src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d2660.5395092487115!2d49.92166373314616!3d40.474226729453235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1saz!2saz!4v1755170904491!5m2!1saz!2saz"
          width="100%"
          height="100%"
          allowFullScreen=""
          loading="lazy"
          className="border-0"
        ></iframe>
      </div>

      {/* Contact Info + Form */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 p-6 mt-8 bg-white rounded-lg shadow-md">
        {/* Left Info */}
        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <FaHome className="text-cyan-600 text-2xl" />
            <div>
              <h2 className="font-bold text-lg">Bakı şəhəri</h2>
              <p className="text-gray-600">Təbriz evləri</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <FaPhoneAlt className="text-cyan-600 text-2xl" />
            <div>
              <a href="tel:+994708047546" className="font-bold text-lg text-cyan-600">
                +994 70 804 75 46
              </a>
              <p className="text-gray-600">Bazar ertəsi - Cümə, 9:00 - 18:00</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <FaEnvelope className="text-cyan-600 text-2xl" />
            <div>
              <a href="mailto:zahreenncms@gmail.com" className="font-bold text-lg text-cyan-600">
                zahreenncms@gmail.com
              </a>
              <p className="text-gray-600">İstənilən vaxt sorğunuzu bizə göndərin!</p>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Adınızı daxil edin"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
          <input
            type="email"
            name="email"
            placeholder="Emailinizi daxil edin"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
          <input
            type="text"
            name="subject"
            placeholder="Başlığı daxil edin"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
          <textarea
            name="message"
            placeholder="Mesajınızı daxil edin"
            value={formData.message}
            onChange={handleChange}
            rows="4"
            required
            className="w-full border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          ></textarea>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-600 cursor-pointer text-white py-2 rounded hover:opacity-90 transition"
          >
            {loading ? "Göndərilir..." : "Mesaj Göndər"}
          </button>
        </form>
      </div>
    </div>
  );
}
