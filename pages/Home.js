import React from 'react';

function Home() {
  return (
    <div className="relative">
      <img
        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90bzozfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Restaurant Ambiance"
        className="w-full h-96 object-cover object-center"
      />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white">
        <h1 className="text-4xl font-bold mb-4">Welcome to Our Restaurant</h1>
        <p className="text-lg">Experience the finest cuisine in a cozy and inviting atmosphere.</p>
      </div>
    </div>
  );
}

export default Home;