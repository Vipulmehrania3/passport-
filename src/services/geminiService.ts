
import { GoogleGenAI, Modality, type Part } from "@google/genai";

// Fix: Aligned API key handling with Gemini API guidelines by using process.env.API_KEY directly. This resolves the TypeScript error regarding 'import.meta.env'.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const model = 'gemini-2.5-flash-image';

export const generatePassportPhoto = async (imagePart: Part): Promise<string | null> => {
  const prompt = `
    Please transform the following image into a professional passport photo.

    Instructions:
    1.  Crop the image to a standard passport photo format, focusing on the head and shoulders.
    2.  The final aspect ratio must be square (1:1).
    3.  Change the background to a solid, uniform white color (#FFFFFF).
    4.  Ensure the person's clothing and appearance remain exactly as they are in the original photo. Do not alter their clothes, hair, or facial features.
    5.  The lighting should be neutral and even, without harsh shadows.
    6.  The person should be facing forward with a neutral expression.
    7.  The final image quality should be high-resolution and suitable for printing.
    `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          imagePart,
          { text: prompt },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    const firstCandidate = response.candidates?.[0];
    const imageResponsePart = firstCandidate?.content?.parts?.find(part => part.inlineData);

    if (imageResponsePart?.inlineData?.data) {
      return imageResponsePart.inlineData.data;
    }
    
    return null;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to communicate with the AI model.");
  }
};