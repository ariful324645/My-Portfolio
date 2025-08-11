import React from "react";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
  FaWhatsapp,
} from "react-icons/fa";

const Contact = () => {
  return (
    <div id="contact" className="w-11/12  bg-white rounded-xl shadow-lg border border-indigo-300 mx-auto mt-10">
      <div className="flex flex-col items-center justify-center md:flex-row px-44 w-11/12 mx-auto py-8 gap-8">
        {/* Left Side - Contact Info */}

        <div className="space-y-6 md:w-1/2">
          <h2 className="text-2xl font-bold text-indigo-600 mb-4">
         CONTACT INFO
          </h2>
          <div className="flex items-center gap-3">
            <FaEnvelope className="text-indigo-600 text-2xl" />
            <div>
              <h3 className="text-xl">Email</h3>
              <h1 className="text-xl font-bold">ariful589765@gmail.com</h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <FaPhone className="text-green-600 text-2xl" />
            <div>
              <h3 className="text-xl">Phone</h3>
              <h1 className="text-xl font-bold">+8801785288324</h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <FaWhatsapp className="text-green-500 text-2xl" />
            <div>
              <h3 className="text-xl">WhatsApp</h3>
              <h1 className="text-xl font-bold">+8801785288324</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FaMapMarkerAlt className="text-red-500 text-2xl" />
            <div>
              <h3 className="text-xl">Address</h3>
              <h1 className="text-xl font-bold">Rangpur, Bangladesh</h1>
            </div>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <div className="md:w-1/2 bg-gray-100 p-6  rounded-lg shadow-md">
          <h2 className="font-bold py-4">
            We Are Connected All Time To Help Your Business!
          </h2>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="tel"
              placeholder="Your Phone"
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <textarea
              placeholder="Your Message"
              rows="4"
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ></textarea>

            <button
              type="submit"
              className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
