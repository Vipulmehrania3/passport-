import React from 'react';

interface ActionButtonProps {
  onClick: () => void;
  text: string;
  primary?: boolean;
}

export const ActionButton: React.FC<ActionButtonProps> = ({ onClick, text, primary = false }) => {
  const baseClasses = "inline-flex items-center justify-center px-6 py-3 border text-base font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-300 transform hover:scale-105 hover:shadow-lg";
  
  const primaryClasses = "text-white bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500 border-transparent bg-gradient-to-br from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700";
  const secondaryClasses = "text-gray-700 bg-white hover:bg-gray-50 focus:ring-indigo-500 border-gray-300";

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${primary ? primaryClasses : secondaryClasses}`}
    >
      {text}
    </button>
  );
};
