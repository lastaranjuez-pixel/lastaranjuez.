import { GoogleGenAI, Type, Schema } from "@google/genai";
import { WorkoutPlan, DifficultyLevel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const exerciseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: "Nombre del ejercicio" },
    description: { type: Type.STRING, description: "Instrucciones breves de ejecución" },
    reps: { type: Type.STRING, description: "Duración o repeticiones (ej: 30 seg o 12 reps)" },
    benefits: { type: Type.STRING, description: "Beneficio principal en el core" },
    difficulty: { type: Type.STRING, enum: ["Principiante", "Intermedio", "Avanzado"] }
  },
  required: ["name", "description", "reps", "benefits", "difficulty"]
};

const workoutPlanSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "Un título motivador para la rutina" },
    description: { type: Type.STRING, description: "Breve introducción de la rutina" },
    exercises: {
      type: Type.ARRAY,
      items: exerciseSchema
    }
  },
  required: ["title", "description", "exercises"]
};

export const generateCoreWorkout = async (level: DifficultyLevel): Promise<WorkoutPlan | null> => {
  try {
    const prompt = `Actúa como Luis Sanchez Trucido, experto entrenador de core. Crea una rutina de entrenamiento de core dinámica para un nivel ${level}. 
    La rutina debe tener 4 ejercicios. Sé motivador y profesional.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: workoutPlanSchema,
        systemInstruction: "Eres un asistente de fitness experto especializado en entrenamiento de Core."
      }
    });

    const text = response.text;
    if (!text) return null;

    return JSON.parse(text) as WorkoutPlan;
  } catch (error) {
    console.error("Error generating workout:", error);
    throw error;
  }
};