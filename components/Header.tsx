import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 tracking-tight">
        AI Passport Photo Creator
      </h1>
      <p className="mt-4 text-lg text-gray-800/90 max-w-2xl mx-auto">
        Upload your photo and instantly get a professional, passport-ready version with a perfect white background.
      </p>
    </header>
  );
};