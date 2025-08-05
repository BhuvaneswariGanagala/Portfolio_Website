import React from 'react';

const Contact: React.FC = () => {
  return (
    <section
      id="contact"
      className="py-12 px-6"
      style={{ backgroundColor: '#FFFBDE' }}
    >
      <div className="max-w-4xl mx-auto">
        <h2
          className="text-3xl font-bold mb-6 text-center"
          style={{ color: '#096B68' }}
        >
          Contact Me
        </h2>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <p className="mb-2 text-lg">
            <strong>Email:</strong>{' '}
            <a
              href="mailto:gganagalabhuvaneswari@gmail.com"
              className="text-blue-600 hover:underline"
            >
              gganagalabhuvaneswari@gmail.com
            </a>
          </p>
          <p className="mb-2 text-lg">
            <strong>Phone:</strong> +91 6302174168
          </p>
          <p className="text-lg">
            <strong>Location:</strong> Nuzividu, India
          </p>
        </div>

        {/* Optional Contact Form */}
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 border border-gray-300 rounded-md"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 border border-gray-300 rounded-md"
          />
          <textarea
            rows={4}
            placeholder="Your Message"
            className="w-full p-3 border border-gray-300 rounded-md"
          />
          <button
            type="submit"
            className="bg-[#129990] text-white py-2 px-6 rounded-md hover:bg-[#096B68] transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
