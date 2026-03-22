
import { GoogleGenAI, GenerateContentResponse, Type, Modality } from "@google/genai";

// Updated: Using recommended models for the best performance and compatibility
const textModel = 'gemini-3-flash-preview';
const imageModel = 'gemini-2.5-flash-image';

let aiInstance: GoogleGenAI | null = null;
let initializationError: string | null = null;

function getAiClient(): GoogleGenAI {
  if (initializationError) {
    throw new Error(initializationError);
  }
  
  if (aiInstance) {
    return aiInstance;
  }

  let apiKey: string | undefined;
  try {
    // API key must be obtained exclusively from process.env.API_KEY
    apiKey = process.env.API_KEY;
  } catch (e) {
    apiKey = undefined;
  }

  if (!apiKey) {
    initializationError = "API key is not available. Please ensure the API_KEY environment variable is configured for your application.";
    console.error(initializationError);
    throw new Error(initializationError);
  }

  try {
    // Correct initialization with named parameter
    aiInstance = new GoogleGenAI({ apiKey: apiKey });
    return aiInstance;
  } catch (error) {
    console.error("Failed to initialize GoogleGenAI:", error);
    initializationError = `Failed to initialize Gemini API. ${error instanceof Error ? error.message : String(error)}`;
    throw new Error(initializationError);
  }
}

export const getAiResponse = async (prompt: string): Promise<string> => {
  try {
    const ai = getAiClient();
    const response: GenerateContentResponse = await ai.models.generateContent({
        model: textModel,
        contents: prompt
    });
    // Correct access to .text property
    return response.text || "";
  } catch (error) {
    console.error("Gemini API call failed:", error);
    return `Sorry, I encountered an error. Please try again. Details: ${error instanceof Error ? error.message : String(error)}`;
  }
};

export const getAiJsonResponse = async <T>(prompt: string, schema: any): Promise<T | null> => {
    try {
        const ai = getAiClient();
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: textModel,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: schema,
            },
        });
        
        // Correctly handle JSON extraction from GenerateContentResponse
        const jsonText = (response.text || "").trim();
        return JSON.parse(jsonText) as T;
    } catch (error) {
        console.error("Gemini API JSON call failed:", error);
        return null;
    }
};

export const generateImages = async (prompt: string): Promise<string[]> => {
    try {
        const ai = getAiClient();
        // Updated: Using gemini-2.5-flash-image for generation via generateContent as recommended
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: imageModel,
            contents: {
                parts: [{ text: prompt }]
            },
            config: {
                imageConfig: {
                    aspectRatio: "1:1"
                }
            }
        });

        const images: string[] = [];
        if (response.candidates && response.candidates[0].content.parts) {
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    images.push(part.inlineData.data);
                }
            }
        }
        return images;
    } catch (error) {
        console.error("Image generation failed:", error);
        throw error;
    }
};

export const editImage = async (base64ImageData: string, mimeType: string, prompt: string): Promise<string | null> => {
    try {
        const ai = getAiClient();
        // Updated: Following guidelines for image editing with gemini-2.5-flash-image
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: imageModel,
            contents: {
                parts: [
                    {
                        inlineData: {
                            data: base64ImageData,
                            mimeType: mimeType,
                        },
                    },
                    {
                        text: prompt,
                    },
                ],
            },
        });
        
        if (response.candidates && response.candidates[0].content.parts) {
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    return part.inlineData.data;
                }
            }
        }
        return null;
    } catch (error) {
        console.error("Image editing failed:", error);
        throw error;
    }
};
