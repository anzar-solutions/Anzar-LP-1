import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateBackground() {
  const response = await ai.models.generateContent({
    model: 'gemini-3.1-flash-image-preview',
    contents: {
      parts: [
        {
          text: 'A high-resolution, vertical minimalist technical grid background. Solid deep charcoal or matte black (#121212) background. Uniform thin-line grid (graph paper style) in muted gray (#2A2A2A). A single, subtle hand-drawn scribble circle in clinical blue in the upper-middle area. Architectural, clean, high-tech, flat, 2D, geometric blueprint style. Subtle orange accents to match a black and orange theme. No gradients, no 3D effects.',
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "9:16",
        imageSize: "1K"
      },
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
}
