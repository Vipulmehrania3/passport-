import React from 'react';
import { Spinner } from './Spinner';

interface ImagePreviewProps {
  title: string;
  imageUrl: string | null;
  isLoading?: boolean;
  placeholderText?: string;
}

export const ImagePreview: React.FC<ImagePreviewProps> = ({ title, imageUrl, isLoading = false, placeholderText = "No image available" }) => {
  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
      <div className="w-full aspect-square rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center overflow-hidden shadow-inner relative">
        {isLoading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500 bg-gray-100/50 animate-shimmer">
             <Spinner small/>
             <p className="mt-2 text-sm font-medium">Generating...</p>
          </div>
        ) : imageUrl ? (
          <img src={imageUrl} alt={title} className="w-full h-full object-cover animate-fade-in" />
        ) : (
          <div className="text-center text-gray-400 px-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="mt-2 text-sm">{placeholderText}</p>
          </div>
        )}
      </div>
    </div>
  );
};
