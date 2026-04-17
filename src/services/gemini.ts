import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

export interface PredictionResult {
  label: string;
  confidence: number;
  explanation: string;
  category: string;
  boundingBox?: {
    ymin: number;
    xmin: number;
    ymax: number;
    xmax: number;
  };
}

export async function predictTrafficSign(base64Image: string, mimeType: string): Promise<PredictionResult> {
  const prompt = `
    Analyze this image and identify the traffic sign present.
    Provide the result in the following JSON format:
    {
      "label": "Name of the sign (e.g., Speed Limit 50, Stop, No Entry)",
      "confidence": 0.95 (a number between 0 and 1),
      "category": "Regulatory, Warning, Mandatory, or Informational",
      "explanation": "A very brief 1-sentence description of what this sign means.",
      "boundingBox": { "ymin": 0, "xmin": 0, "ymax": 1000, "xmax": 1000 } (Optional: coordinates if you can detect the sign boundaries strictly 0-1000)
    }
    Only return the JSON. If no traffic sign is found, return an error object.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                data: base64Image.split(',')[1] || base64Image,
                mimeType: mimeType
              }
            }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text || "{}";
    return JSON.parse(text) as PredictionResult;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to process image. Make sure it contains a clear traffic sign.");
  }
}
