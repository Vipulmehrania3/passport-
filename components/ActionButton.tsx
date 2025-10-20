import React from 'react';

interface ActionButtonProps {
  onClick: () => void;
  text: string;
  primary?: boolean;
}

export const ActionButton: React.FC<ActionButtonProps> = ({ onClick, text, primary = false }) => {
  const baseClasses = "inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105 active:scale-100";
  
  const primaryClasses = "text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:ring-indigo-500";
  const secondaryClasses = "text-gray-800 bg-gray-200 hover:bg-gray-300 focus:ring-gray-400";

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${primary ? primaryClasses : secondaryClasses}`}
    >
      {text}
    </button>
  );
};