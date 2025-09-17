
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center mb-6 md:mb-8">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
        Gemini Calorie Counter
      </h1>
      <p className="text-gray-500 mt-2">
        Add food items and get an AI-powered calorie estimate.
      </p>
    </header>
  );
};

export default Header;
