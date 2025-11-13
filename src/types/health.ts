// User Input Data
export interface UserInput {
  name: string;
  age: number;
  currentWeight: number;
  height: number;
  goalWeight: number;
  exerciseTimePerDay: number;
}

// Health Report Data
export interface HealthReport {
  userInput: UserInput;
  summary: string;
  bmi: number;
  bmiCategory: string;
  exerciseCalendar: ExerciseDay[];
  nutritionInsights: NutritionData;
  weightProgress: WeightWeek[];
  timelineWeeks: number;
  estimatedGoalDate: string;
  bodyComposition: BodyComposition;
  activityComposition: ActivityComposition;
}

// Exercise Calendar
export interface ExerciseDay {
  day: string;
  activity: string;
  duration: number;
  caloriesBurned: number;
  intensity: "Low" | "Moderate" | "High";
}

// Nutrition Data
export interface NutritionData {
  dailyCalories: number;
  protein: { grams: number; percentage: number };
  carbs: { grams: number; percentage: number };
  fats: { grams: number; percentage: number };
  mealPlan?: string;
}

// Weight Progress
export interface WeightWeek {
  week: number;
  weight: number;
}

// Body Composition
export interface BodyComposition {
  muscleMass: number;
  fatMass: number;
  waterMass: number;
  boneMass: number;
}

// Activity Composition
export interface ActivityComposition {
  cardio: number;
  strength: number;
  stretching: number;
  rest: number;
}

// API Response
export interface APIResponse {
  success: boolean;
  data?: HealthReport;
  error?: string;
}
