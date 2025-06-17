"use client"

import React, { useState } from "react";

const Page = () => {

  const [response, setResponse] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = {};

    if (!formData.name.trim()) errors.name = "Name is required";
    if (!formData.email.trim()) errors.email = "Email is required";
    if (!formData.subject.trim()) errors.subject = "Subject is required";
    if (!formData.message.trim()) errors.message = "Message is required";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    try {
      const htmlFormattedMessage = `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${formData.name}</p>
        <p><strong>Email:</strong> ${formData.email}</p>
        <p><strong>Subject:</strong> ${formData.subject}</p>
        <p><strong>Message:</strong><br />${formData.message}</p>
      `;
      const response = await fetch("https://qtsurvey.rajeshnagar.site/api/u1/email/send-contact-email", {
      // const response = await fetch("http://localhost:8585/api/u1/email/send-contact-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          to: "rajesh@quintustech.co.in",
          // to: "upadhyayaniruddh482@gmail.com",
          subject: `New Contact Form Submission from ${formData.name}`,
          htmlContent: htmlFormattedMessage,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setResponse("Form submitted successfully.");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        setErrors({ error: data.message || "Something went wrong" });
      }
    } catch (err) {
      console.error("Form submission error:", err);
      setErrors({ error: "Network or server error" });
    }
  };

  return (
    <div>
      {/* <div className="bg-[#293072] py-47 text-white text-center"> */}
      <div className="bg-[linear-gradient(257.47deg,_#E9F8FF_0%,_#F3F1FD_100%)] py-47 text-black text-center">
        <h1 className="text-6xl font-bold">Need Help?</h1>
      </div>

      <div className="max-w-7xl m-auto pt-30 px-5 md:px-8 py-16 flex flex-col lg:flex-row gap-10">
        {/* Info */}
        <div className="lg:w-1/2 space-y-6">
          <h6 className="text-1xl font-extrabold text-[#293072]">CONTACT</h6>
          <h2 className="text-3xl md:text-6xl font-extrabold text-[#1c1c1c]">How can we help you?</h2>
          <p className="text-gray-600">
            We welcome your inquiries, feedback, and collaboration opportunities. For any assistance or information, please feel free to reach out to our team.
          </p>

          <div className="space-y-8 pt-10">
            <div className="flex items-center gap-4">
              <div className="bg-[#b8fff7] rounded-full p-3">
                <svg className="w-6 h-6 text-[#293072]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 10.882l7.997-4.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 5-8-5V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <p className="font-semibold">Hello@quintustech.co.in</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-[#b8fff7] rounded-full p-3">
                <svg className="w-6 h-6 text-[#293072]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </div>
              <p className="font-semibold">073168 30403</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-[#b8fff7] rounded-full p-3">
                <svg className="w-6 h-6 text-[#293072]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
              <p className="font-semibold">503, Shagun Arcade,<br /> AB Road, Indore</p>
            </div>
          </div>
        </div>

        {/* Contact - Form */}
        <div className="lg:w-1/2 bg-white shadow-lg m-auto p-12 border border-[#e9e9e9] rounded-4xl">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-gray-900 font-extrabold mb-1">Name:</label>
              <input
                type="text"
                className="w-full border border-gray-300 px-4 py-2 rounded-md" 
                placeholder="Your Name" 
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>
            <div>
              <label className="block text-gray-900 font-extrabold mb-1">Email:</label>
              <input
                type="email"
                className="w-full border border-gray-300 px-4 py-2 rounded-md" 
                placeholder="Your Email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>
            <div>
              <label className="block text-gray-900 font-extrabold mb-1">Subject:</label>
              <input
                type="text" 
                className="w-full border border-gray-300 px-4 py-2 rounded-md" 
                placeholder="Support Topic" 
                name="subject"
                value={formData.subject}
                onChange={handleChange}
              />
              {errors.subject && (
                <p className="text-red-500 text-sm mt-1">{errors.subject}</p>
              )}
            </div>
            <div>
              <label className="block text-gray-900 font-extrabold mb-1">Message:</label>
              <textarea
                rows={5}
                className="w-full border border-gray-300 px-4 py-2 rounded-md" 
                placeholder="Your message..." 
                name="message"
                value={formData.message}
                onChange={handleChange}
              />
              {errors.message && (
                <p className="text-red-500 text-sm mt-1">{errors.message}</p>
              )}
            </div>
            {response && (
              <p className="text-green-600 text-center mb-4">{response}</p>
            )}
            <button type="submit" className="bg-[#293072] text-white px-6 py-3 rounded-xl font-semibold">
              Submit
            </button>
          </form>
        </div>
      </div>

      {/* Contact Map Start */}
      <section className="contact-map v1">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.443301161449!2d75.8950892!3d22.7489242!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39631d66b1470cd9%3A0x71666e1ea8060b5f!2sQuintus%20Tech%20Pvt%20Ltd!5e0!3m2!1sen!2sin!4v1706044368352!5m2!1sen!2sin?key=&loading=async"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
        ></iframe>
      </section>

    </div>
  );
};

export default Page;
