"use client";
import PageTitle from "@/components/PageTitle";
import { Award, Heart, Target, TrendingUp, Users, Zap } from "lucide-react";

export default function About() {
  const stats = [
    {
      label: "Active Users",
      value: "50K+",
      icon: <Users className="text-green-600" size={32} />,
    },
    {
      label: "Products Sold",
      value: "100K+",
      icon: <TrendingUp className="text-green-600" size={32} />,
    },
    {
      label: "Trusted Stores",
      value: "1K+",
      icon: <Award className="text-green-600" size={32} />,
    },
    {
      label: "Countries",
      value: "50+",
      icon: <Target className="text-green-600" size={32} />,
    },
  ];

  const values = [
    {
      icon: <Heart className="text-green-600" size={28} />,
      title: "Customer First",
      description:
        "We prioritize our customers' satisfaction and deliver exceptional service every day.",
    },
    {
      icon: <Zap className="text-green-600" size={28} />,
      title: "Innovation",
      description:
        "Constantly evolving to provide the best platform for buying and selling online.",
    },
    {
      icon: <Award className="text-green-600" size={28} />,
      title: "Quality",
      description:
        "We ensure high-quality products and reliable services across our entire platform.",
    },
  ];

  const team = [
    { name: "Sarah Johnson", role: "CEO & Founder", image: "👩‍💼" },
    { name: "Michael Chen", role: "CTO", image: "👨‍💻" },
    { name: "Emma Wilson", role: "Head of Operations", image: "👩‍💼" },
    { name: "David Martinez", role: "Customer Success Lead", image: "👨‍💼" },
  ];

  return (
    <div>
      <PageTitle title="About GoCart" />

      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        {/* Hero Section */}
        <div className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              About <span className="text-green-600">GoCart</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              We're revolutionizing e-commerce by empowering sellers and
              connecting them with millions of buyers worldwide. GoCart is your
              trusted platform for shopping and selling with confidence.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-y border-slate-200">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-4">{stat.icon}</div>
                  <p className="text-3xl md:text-4xl font-bold text-green-600 mb-2">
                    {stat.value}
                  </p>
                  <p className="text-slate-600 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Our Story Section */}
        <div className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-slate-900 mb-6">
                  Our Story
                </h2>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  Founded in 2020, GoCart started with a simple vision: to make
                  e-commerce accessible and profitable for everyone. What began
                  as a small startup has grown into a thriving marketplace
                  trusted by thousands of sellers and used by millions of
                  customers.
                </p>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  We believe that everyone should have the opportunity to build
                  a successful online business. That's why we've built GoCart to
                  be intuitive, powerful, and affordable for sellers of all
                  sizes.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Today, we continue to innovate and expand our services to
                  better serve our community of buyers and sellers worldwide.
                </p>
              </div>
              <div className="bg-gradient-to-br from-green-100 to-green-50 rounded-lg p-12 text-center">
                <div className="text-6xl mb-4">🚀</div>
                <h3 className="text-2xl font-bold text-slate-900">
                  Empowering Commerce
                </h3>
                <p className="text-slate-600 mt-2">
                  Connecting sellers and buyers across the globe
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Our Values Section */}
        <div className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-slate-900 text-center mb-12">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-8 border border-slate-200"
                >
                  <div className="mb-4">{value.icon}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-slate-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Our Team Section */}
        <div className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-slate-900 text-center mb-12">
              Our Leadership Team
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition text-center p-8 border border-slate-200"
                >
                  <div className="text-6xl mb-4">{member.image}</div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-green-600 font-medium">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-green-600 to-green-700 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8">Why Choose GoCart?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white bg-opacity-10 rounded-lg p-6 backdrop-blur-sm">
                <h3 className="text-xl font-bold mb-2">✓ Easy to Use</h3>
                <p className="text-green-50">
                  Intuitive interface designed for sellers of all skill levels
                </p>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-6 backdrop-blur-sm">
                <h3 className="text-xl font-bold mb-2">✓ Affordable Fees</h3>
                <p className="text-green-50">
                  Competitive pricing so you keep more of your profits
                </p>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-6 backdrop-blur-sm">
                <h3 className="text-xl font-bold mb-2">✓ 24/7 Support</h3>
                <p className="text-green-50">
                  Dedicated customer support whenever you need us
                </p>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-6 backdrop-blur-sm">
                <h3 className="text-xl font-bold mb-2">✓ Global Reach</h3>
                <p className="text-green-50">
                  Access millions of customers worldwide
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg border border-slate-200 p-12 text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Ready to Join Our Community?
            </h2>
            <p className="text-slate-600 mb-8">
              Start your e-commerce journey with GoCart today
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition">
                Start Selling
              </button>
              <button className="px-8 py-3 bg-slate-200 hover:bg-slate-300 text-slate-900 font-semibold rounded-lg transition">
                Browse Products
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
