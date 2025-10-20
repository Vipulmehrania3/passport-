import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 tracking-tight bg-gradient-to-br from-indigo-600 to-purple-500 bg-clip-text text-transparent text-glow">
        AI Passport Photo Creator
      </h1>
      <p className="mt-4 text-base sm:text-lg text-gray-500 max-w-xl mx-auto">
        Instantly transform your photo into a professional, passport-ready version with a perfect white background.
      </p>
    </header>
  );
};
