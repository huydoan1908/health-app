import { GoogleGenAI } from "@google/genai";
import type { HealthReport, UserInput } from "../types/health";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

class HealthLLMService {
  static async generateHealthReport(
    userInput: UserInput
  ): Promise<HealthReport> {
    const prompt = this.buildPrompt(userInput);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          systemInstruction:
            "You are a professional health and fitness advisor. Provide detailed and accurate health plans based on user data.",
          temperature: 0.7,
        },
      });

      const data = JSON.parse(response.text || "{}");
      return this.parseHealthReport(data, userInput);
    } catch (error) {
      console.log(error);
      return Promise.reject(new Error("Failed to generate health report"));
    }
  }

  private static buildPrompt(userInput: UserInput): string {
    const bmi = (
      userInput.currentWeight /
      (userInput.height / 100) ** 2
    ).toFixed(1);

    return `
Please analyze this user's health profile and provide a comprehensive personalized health plan:

User Profile:
- Name: ${userInput.name}
- Age: ${userInput.age} years
- Current Weight: ${userInput.currentWeight} kg
- Height: ${userInput.height} cm
- Goal Weight: ${userInput.goalWeight} kg
- Available Exercise Time: ${userInput.exerciseTimePerDay} minutes per day
- Current BMI: ${bmi}

Generate a detailed JSON response with the following structure:
{
  "summary": "A comprehensive 2-3 sentence health summary",
  "bmiCategory": "Underweight|Normal|Overweight|Obese",
  "weeklyCalories": number,
  "exerciseCalendar": [
    {
      "day": "Monday",
      "activity": "activity name",
      "duration": number,
      "caloriesBurned": number,
      "intensity": "Low/Moderate/High"
    }
  ],
  "nutritionInsights": {
    "dailyCalories": number,
    "protein": { "grams": number, "percentage": number },
    "carbs": { "grams": number, "percentage": number },
    "fats": { "grams": number, "percentage": number },
    "mealPlan": "Brief meal plan description"
  },
  "weightProgress": [
    { "week": 0, "weight": number },
    { "week": 2, "weight": number },
    ...up to final week, maximum 5 items
  ],
  "timelineWeeks": number,
  "bodyComposition": {
    "muscleMass": number,
    "fatMass": number,
    "waterMass": number,
    "boneMass": number
  },
  "activityComposition": {
    "cardio": number,
    "strength": number,
    "stretching": number,
    "rest": number
  }
}

Ensure all percentages add up to 100 and the weight progress shows a realistic week-by-week trajectory. 
The entire response must be the JSON object only. DO NOT include any surrounding text, explanations, or Markdown code fences.
`;
  }

  private static parseHealthReport(
    data: Record<string, unknown>,
    userInput: UserInput
  ): HealthReport {
    const bmi = Number(
      (userInput.currentWeight / (userInput.height / 100) ** 2).toFixed(1)
    );
    const estimatedWeeks =
      Math.abs(userInput.currentWeight - userInput.goalWeight) / 0.5; // 0.5kg per week
    const goalDate = new Date();
    goalDate.setDate(goalDate.getDate() + estimatedWeeks * 7);

    return {
      userInput,
      summary: String(data.summary || "Health report generated"),
      bmi,
      bmiCategory: String(data.bmiCategory || "Normal"),
      exerciseCalendar: Array.isArray(data.exerciseCalendar)
        ? data.exerciseCalendar.map((day: Record<string, unknown>) => ({
            day: String(day.day || "Day"),
            activity: String(day.activity || "Exercise"),
            duration: Number(day.duration || 30),
            caloriesBurned: Number(day.caloriesBurned || 300),
            intensity: String(day.intensity || "Moderate") as
              | "Low"
              | "Moderate"
              | "High",
          }))
        : [],
      nutritionInsights: {
        dailyCalories: Number(
          (data.nutritionInsights as Record<string, unknown>)?.dailyCalories ||
            2000
        ),
        protein: {
          grams: Number(
            (
              (data.nutritionInsights as Record<string, unknown>)
                ?.protein as Record<string, unknown>
            )?.grams || 100
          ),
          percentage: Number(
            (
              (data.nutritionInsights as Record<string, unknown>)
                ?.protein as Record<string, unknown>
            )?.percentage || 30
          ),
        },
        carbs: {
          grams: Number(
            (
              (data.nutritionInsights as Record<string, unknown>)
                ?.carbs as Record<string, unknown>
            )?.grams || 250
          ),
          percentage: Number(
            (
              (data.nutritionInsights as Record<string, unknown>)
                ?.carbs as Record<string, unknown>
            )?.percentage || 45
          ),
        },
        fats: {
          grams: Number(
            (
              (data.nutritionInsights as Record<string, unknown>)
                ?.fats as Record<string, unknown>
            )?.grams || 65
          ),
          percentage: Number(
            (
              (data.nutritionInsights as Record<string, unknown>)
                ?.fats as Record<string, unknown>
            )?.percentage || 25
          ),
        },
        mealPlan: String(
          (data.nutritionInsights as Record<string, unknown>)?.mealPlan ||
            "Balanced nutrition plan"
        ),
      },
      weightProgress: Array.isArray(data.weightProgress)
        ? (data.weightProgress as Array<Record<string, unknown>>).map(
            (week) => ({
              week: Number(week.week || 0),
              weight: Number(week.weight || userInput.currentWeight),
            })
          )
        : [],
      timelineWeeks: Number(data.timelineWeeks || Math.ceil(estimatedWeeks)),
      estimatedGoalDate: goalDate.toISOString().split("T")[0],
      bodyComposition: {
        muscleMass: Number(
          (data.bodyComposition as Record<string, unknown>)?.muscleMass || 30
        ),
        fatMass: Number(
          (data.bodyComposition as Record<string, unknown>)?.fatMass || 25
        ),
        waterMass: Number(
          (data.bodyComposition as Record<string, unknown>)?.waterMass || 35
        ),
        boneMass: Number(
          (data.bodyComposition as Record<string, unknown>)?.boneMass || 10
        ),
      },
      activityComposition: {
        cardio: Number(
          (data.activityComposition as Record<string, unknown>)?.cardio || 40
        ),
        strength: Number(
          (data.activityComposition as Record<string, unknown>)?.strength || 35
        ),
        stretching: Number(
          (data.activityComposition as Record<string, unknown>)?.stretching ||
            15
        ),
        rest: Number(
          (data.activityComposition as Record<string, unknown>)?.rest || 10
        ),
      },
    };
  }
}

export default HealthLLMService;
