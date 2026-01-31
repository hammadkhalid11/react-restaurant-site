import React from 'react';
import ContactForm from '../components/ContactForm';

function Contact() {
  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Contact Us</h2>
        <div className="bg-white shadow-md rounded-lg p-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}

export default Contact;