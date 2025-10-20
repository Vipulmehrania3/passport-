
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 tracking-tight">
        AI Passport Photo Creator
      </h1>
      <p className="mt-3 text-lg text-gray-600 max-w-xl mx-auto">
        Upload your photo and instantly get a professional, passport-ready version with a perfect white background.
      </p>
    </header>
  );
};
