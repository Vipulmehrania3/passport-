import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ImagePreview } from './components/ImagePreview';
import { DownloadButton } from './components/DownloadButton';
import { ActionButton } from './components/ActionButton';
import { Spinner } from './components/Spinner';
import { generatePassportPhoto } from './services/geminiService';
import { fileToGenerativePart } from './utils/fileUtils';
import type { FileDetails } from './types';

const App: React.FC = () => {
  const [originalFile, setOriginalFile] = useState<FileDetails | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalFile({
        file: file,
        dataUrl: reader.result as string,
      });
      setProcessedImage(null);
      setError(null);
    };
    reader.onerror = () => {
      setError('Failed to read the file. Please try another image.');
    };
    reader.readAsDataURL(file);
  };

  const processImage = useCallback(async () => {
    if (!originalFile) {
      setError('No image selected to process.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const imagePart = await fileToGenerativePart(originalFile.file);
      const generatedImageBase64 = await generatePassportPhoto(imagePart);
      if (generatedImageBase64) {
        setProcessedImage(`data:image/png;base64,${generatedImageBase64}`);
      } else {
        throw new Error('The AI model did not return an image. Please try again.');
      }
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate passport photo. ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [originalFile]);

  const handleReset = () => {
    setOriginalFile(null);
    setProcessedImage(null);
    setIsLoading(false);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4 sm:p-6 lg:p-8 font-sans">
      <div className="w-full max-w-2xl mx-auto animate-fade-in-up">
        <Header />
        <main className="mt-8 bg-white/70 backdrop-blur-xl rounded-2xl shadow-2xl shadow-indigo-100/50 p-6 sm:p-8 text-center transition-all duration-300 border border-white/50">
          {isLoading && <Spinner />}
          
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-6" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          {!originalFile && <ImageUploader onImageUpload={handleImageUpload} />}

          {originalFile && (
            <div className="flex flex-col items-center gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                <ImagePreview title="Original Photo" imageUrl={originalFile.dataUrl} />
                <ImagePreview 
                  title="Passport Photo" 
                  imageUrl={processedImage}
                  isLoading={isLoading}
                  placeholderText="Your passport photo will appear here."
                />
              </div>
              
              <div className="flex flex-wrap justify-center gap-4 mt-4 w-full">
                {!processedImage && !isLoading && (
                  <ActionButton onClick={processImage} text="Generate Passport Photo" primary />
                )}
                {processedImage && (
                  <DownloadButton imageUrl={processedImage} />
                )}
                <ActionButton onClick={handleReset} text="Start Over" />
              </div>
            </div>
          )}
        </main>
        <footer className="text-center text-gray-400 text-xs mt-8 tracking-wide">
          <p>&copy; {new Date().getFullYear()} AI Passport Photo Creator. Magic by Gemini.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;