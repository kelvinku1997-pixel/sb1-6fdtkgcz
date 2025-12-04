import React from 'react';
import ContactComponent from '../components/Contact';

const Contact = () => {
  return (
    <div className="pt-16">
      <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Ready to start your next project? Get in touch with our team today
          </p>
        </div>
      </div>
      <ContactComponent />
    </div>
  );
};

export default Contact;