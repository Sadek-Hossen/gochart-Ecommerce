"use client";
import PageTitle from "@/components/PageTitle";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    phone: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log("Form submitted:", formData);
    setSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "", phone: "" });
      setSubmitted(false);
    }, 3000);
  };

  const contactInfo = [
    {
      icon: <Mail className="text-green-600" size={24} />,
      title: "Email",
      value: "support@gocart.com",
      description: "We reply within 24 hours",
    },
    {
      icon: <Phone className="text-green-600" size={24} />,
      title: "Phone",
      value: "+1 (555) 123-4567",
      description: "Available 9AM - 6PM EST",
    },
    {
      icon: <MapPin className="text-green-600" size={24} />,
      title: "Location",
      value: "123 Commerce St, NY 10001",
      description: "Visit our main office",
    },
    {
      icon: <Clock className="text-green-600" size={24} />,
      title: "Business Hours",
      value: "Mon - Fri: 9AM - 6PM",
      description: "Saturday: 10AM - 4PM",
    },
  ];

  return (
    <div>
      <PageTitle title="Contact Us" />

      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Get in Touch With Us
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Have questions about our products or services? We'd love to hear
              from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Contact Info Cards */}
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6 border border-slate-200 hover:border-green-600"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-green-50 rounded-lg">{info.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900 mb-1">
                      {info.title}
                    </h3>
                    <p className="text-green-600 font-medium mb-1">
                      {info.value}
                    </p>
                    <p className="text-sm text-slate-500">{info.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-lg shadow-md border border-slate-200 p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                Send us a Message
              </h2>

              {submitted ? (
                <div className="flex items-center justify-center h-96 bg-green-50 rounded-lg border-2 border-green-200">
                  <div className="text-center">
                    <div className="mb-4 text-6xl">✓</div>
                    <h3 className="text-2xl font-bold text-green-600 mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-slate-600">
                      Thank you for contacting us. We'll get back to you soon!
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Subject *
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition"
                        placeholder="How can we help?"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="6"
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition resize-none"
                      placeholder="Tell us more about your inquiry..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2 group"
                  >
                    <Send
                      size={18}
                      className="group-hover:translate-x-1 transition"
                    />
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* FAQ Section */}
            <div className="flex flex-col gap-6">
              <div className="bg-white rounded-lg shadow-md border border-slate-200 p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">
                      How long does shipping take?
                    </h3>
                    <p className="text-slate-600 text-sm">
                      Standard shipping typically takes 5-7 business days.
                      Express shipping is available for 2-3 business day
                      delivery.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">
                      What's your return policy?
                    </h3>
                    <p className="text-slate-600 text-sm">
                      We offer a 30-day money-back guarantee on all products. No
                      questions asked!
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">
                      Do you offer international shipping?
                    </h3>
                    <p className="text-slate-600 text-sm">
                      Yes, we ship to over 100 countries worldwide. Shipping
                      costs vary by location.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">
                      How can I track my order?
                    </h3>
                    <p className="text-slate-600 text-sm">
                      Once your order ships, you'll receive a tracking number
                      via email that you can use to monitor delivery.
                    </p>
                  </div>
                </div>
              </div>

              {/* Newsletter Signup */}
              <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-lg shadow-md p-8 text-white">
                <h3 className="text-2xl font-bold mb-3">Stay Updated</h3>
                <p className="text-green-50 mb-4">
                  Subscribe to our newsletter for updates on new products and
                  special offers.
                </p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="flex-1 px-4 py-2 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-white"
                  />
                  <button className="bg-white hover:bg-slate-100 transition text-green-600 font-semibold px-6 py-2 rounded-lg">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
