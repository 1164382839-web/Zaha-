import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Helper to clean base64 string
const cleanBase64 = (base64Data: string) => {
  return base64Data.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');
};

const getMimeType = (base64Data: string) => {
  const match = base64Data.match(/^data:image\/(png|jpeg|jpg|webp);base64,/);
  return match ? `image/${match[1]}` : 'image/jpeg';
};

export const generateImageEdit = async (
  imageBase64: string, 
  prompt: string
): Promise<string> => {
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  // Use gemini-2.5-flash-image for "Nano banana" powered editing/generation
  const model = "gemini-2.5-flash-image";

  try {
    const cleanData = cleanBase64(imageBase64);
    const mimeType = getMimeType(imageBase64);

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            text: prompt,
          },
          {
            inlineData: {
              data: cleanData,
              mimeType: mimeType,
            },
          },
        ],
      },
    });

    // Extract image from response
    // The model might return text + image or just image. We need to find the inlineData.
    const parts = response.candidates?.[0]?.content?.parts;
    
    if (!parts) {
      throw new Error("No content generated");
    }

    // Look for the image part
    const imagePart = parts.find(part => part.inlineData && part.inlineData.data);

    if (imagePart && imagePart.inlineData) {
        return `data:${imagePart.inlineData.mimeType || 'image/png'};base64,${imagePart.inlineData.data}`;
    }

    // If no image part found, maybe there's a text refusal or error
    const textPart = parts.find(part => part.text);
    if (textPart) {
        console.warn("Model returned text instead of image:", textPart.text);
        throw new Error(`Model returned text: ${textPart.text.substring(0, 100)}...`);
    }

    throw new Error("No valid image data found in response");

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to generate image");
  }
};
