import { GoogleGenAI, Type } from "@google/genai";
import { NutritionInfo } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        calories: { type: Type.INTEGER, description: 'Estimated calories in kcal.' },
        carbs: { type: Type.INTEGER, description: 'Estimated carbohydrates in grams.' },
        protein: { type: Type.INTEGER, description: 'Estimated protein in grams.' },
        fat: { type: Type.INTEGER, description: 'Estimated fat in grams.' },
    },
    required: ['calories', 'carbs', 'protein', 'fat'],
};


export const getNutritionInfo = async (foodName: string): Promise<NutritionInfo> => {
  try {
    const prompt = `Provide a nutritional estimate (calories, carbs, protein, and fat) for a standard serving of: "${foodName}". If you cannot determine the nutritional information, return 0 for all values.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonString = response.text.trim();
    const nutritionData = JSON.parse(jsonString);

    if (
      typeof nutritionData.calories !== 'number' ||
      typeof nutritionData.carbs !== 'number' ||
      typeof nutritionData.protein !== 'number' ||
      typeof nutritionData.fat !== 'number'
    ) {
        throw new Error("Invalid nutrition data format from API");
    }

    return nutritionData as NutritionInfo;

  } catch (error) {
    console.error(`Error fetching nutrition info for ${foodName}:`, error);
    throw new Error(`Failed to get nutrition info for "${foodName}".`);
  }
};
