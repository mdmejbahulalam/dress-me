
import { GoogleGenAI, Type } from "@google/genai";
import { FitAnalysisResult } from "../types";

/**
 * Predicts the fit using Gemini 3 Pro with detailed reasoning.
 */
export async function predictFit(
  bodyImageBase64: string,
  garmentImageBase64: string,
  sizeChart: string,
  stats: {
    height?: string;
    weight?: string;
    bodyShape?: string;
    bust?: string;
    waist?: string;
    hip?: string;
    shoulder?: string;
  }
): Promise<FitAnalysisResult> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    You are the 'Dress Me' AI Fashion Architect.
    Input: Full-body human image, Garment image, Size chart, and User physical stats.
    Task: Calculate precise fit data with luxury boutique standards.
    Strict JSON Output required.
  `;

  const prompt = `
    Analyze fit for this garment against the user's profile.
    
    PRIMARY USER STATS:
    - Height: ${stats.height}cm
    - Weight: ${stats.weight}kg
    - Body Shape: ${stats.bodyShape}
    
    GRANULAR MEASUREMENTS (IF PROVIDED):
    - Bust/Chest: ${stats.bust || 'Not provided'}
    - Waist: ${stats.waist || 'Not provided'}
    - Hips: ${stats.hip || 'Not provided'}
    - Shoulder Width: ${stats.shoulder || 'Not provided'}

    SIZE CHART REFERENCE:
    ${sizeChart}
    
    INSTRUCTIONS:
    1. Use provided granular measurements as ground truth over visual estimation if they exist.
    2. Analyze the body image to confirm proportions.
    3. Compare against the size chart meticulously.
    4. Provide extreme accuracy in sizing recommendations.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: {
      parts: [
        { text: prompt },
        { inlineData: { mimeType: 'image/jpeg', data: bodyImageBase64.split(',')[1] || bodyImageBase64 } },
        { inlineData: { mimeType: 'image/jpeg', data: garmentImageBase64.split(',')[1] || garmentImageBase64 } }
      ]
    },
    config: {
      systemInstruction,
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          recommended_size: { type: Type.STRING },
          fit_score: { type: Type.NUMBER },
          fit_type: { type: Type.STRING },
          tight_areas: { type: Type.ARRAY, items: { type: Type.STRING } },
          loose_areas: { type: Type.ARRAY, items: { type: Type.STRING } },
          body_shape: { type: Type.STRING },
          posture: { type: Type.STRING },
          confidence_level: { type: Type.STRING },
          return_risk: { type: Type.STRING },
          measurement_confidence: { type: Type.STRING },
          reasoning_summary: { type: Type.STRING },
        },
        required: ["recommended_size", "fit_score", "fit_type", "tight_areas", "loose_areas", "body_shape", "posture", "confidence_level", "return_risk", "measurement_confidence", "reasoning_summary"]
      }
    }
  });

  try {
    const text = response.text;
    return JSON.parse(text || '{}') as FitAnalysisResult;
  } catch (error) {
    throw new Error("AI analysis error.");
  }
}

/**
 * Generates an ultra-high-fidelity virtual try-on using Gemini 2.5 Flash Image.
 * Focused on professional studio quality.
 */
export async function generateTryOn(
  bodyImageBase64: string,
  garmentImageBase64: string
): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { inlineData: { mimeType: 'image/jpeg', data: bodyImageBase64.split(',')[1] || bodyImageBase64 } },
        { inlineData: { mimeType: 'image/jpeg', data: garmentImageBase64.split(',')[1] || garmentImageBase64 } },
        { text: 'ULTRA-LUXURY STUDIO TRANSFORMATION: Create a 4K resolution photorealistic image. Requirements: 1. The person from image 1 must be wearing the exact garment from image 2. 2. Simulate complex fabric behavior: high-end drape, natural creases, material texture (silk/cotton/denim), and exact seam alignment. 3. Perfect lighting: cast realistic shadows from the garment onto the skin and environment. 4. Maintain skin micro-textures and facial features with zero distortion. 5. The final image should look like it was taken by a world-class fashion photographer in a controlled studio environment.' }
      ]
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("Try-on generation failed.");
}

export async function editImage(
  sourceImageBase64: string,
  prompt: string
): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { 
          inlineData: { 
            mimeType: 'image/jpeg', 
            data: sourceImageBase64.split(',')[1] || sourceImageBase64 
          } 
        },
        { text: prompt }
      ]
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("Image edit failed.");
}
