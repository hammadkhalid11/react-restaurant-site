import React from 'react';

function AboutUs() {
  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">About Us</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <img
              src="https://images.unsplash.com/photo-1556761175-b413da4ca267?q=80&w=2073&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90bzozfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Restaurant Interior"
              className="w-full h-auto rounded-lg shadow-md"
            />
          </div>
          <div>
            <p className="text-gray-700 text-lg mb-4">
              Our restaurant was founded in 2005 with a passion for serving delicious food made from fresh, local ingredients. We strive to create a warm and welcoming atmosphere for all our guests.
            </p>
            <p className="text-gray-700 text-lg">
              Our mission is to provide exceptional dining experiences that leave a lasting impression. We are committed to quality, innovation, and customer satisfaction.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;