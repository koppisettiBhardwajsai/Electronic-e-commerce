import React from "react";

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="bg-gradient-to-r from-blue-800 to-blue-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About ElectroShop
          </h1>
          <p className="text-lg max-w-2xl mx-auto">
            Leading the way in quality electronics and unbeatable service since
            2024.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-6 text-blue-800">
          Our Journey
        </h2>
        <p className="text-gray-700 text-lg leading-relaxed text-center">
          ElectroShop was founded with a mission to make the latest technology
          accessible to everyone. What started as a small online store is now a
          thriving platform offering smartphones, laptops, accessories, and more
          — all curated for performance, quality, and value.
        </p>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10 text-blue-800">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-6 bg-blue-50 rounded-lg shadow hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold text-blue-700 mb-2">
                Quality First
              </h3>
              <p className="text-gray-600">
                We offer only the most trusted and high-performance tech
                products to our customers.
              </p>
            </div>
            <div className="p-6 bg-blue-50 rounded-lg shadow hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold text-blue-700 mb-2">
                Customer-Centric
              </h3>
              <p className="text-gray-600">
                Your satisfaction is our success. We go above and beyond to
                support your needs.
              </p>
            </div>
            <div className="p-6 bg-blue-50 rounded-lg shadow hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold text-blue-700 mb-2">
                Innovation
              </h3>
              <p className="text-gray-600">
                From cutting-edge gadgets to smart solutions, we’re always
                evolving with technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="max-w-2xl mx-auto text-lg">
            To empower individuals and businesses by delivering top-quality
            electronics and creating a seamless digital shopping experience.
          </p>
        </div>
      </section>

      <section className="py-12 bg-white text-center">
        <h2 className="text-2xl font-bold mb-4 text-blue-800">
          Want to Know More?
        </h2>
        <p className="mb-6 text-gray-600">
          We’re here to help. Feel free to reach out to our team for any
          queries.
        </p>
        <a
          href="/contact"
          className="inline-block bg-orange-500 hover:bg-orange-600 text-white py-3 px-6 rounded-lg font-semibold transition-colors"
        >
          Contact Us
        </a>
      </section>
    </div>
  );
};

export default About;
