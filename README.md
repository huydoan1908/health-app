# HealthyMe AI

## Features

### Core Functionality
- **Health Profile Input Form**: Collect user data (name, age, weight, height, goal weight, exercise time)
- **AI-Powered Report Generation**: Generate comprehensive personalized health reports using LLM APIs
- **State Management**: Redux for robust state management
- **Data Visualization**: Multiple chart types using Ant Design Charts
- **PDF Export**: Download health reports as PDF documents
- **Responsive Design**: Mobile-friendly UI with Ant Design components

### Report Sections
1. **Health Summary**
   - Current BMI calculation and categorization
   - Health status overview
   - Goal achievement date estimation
   - Timeline in weeks

2. **Weight Progress Timeline**
   - Line chart showing weekly weight progression
   - Visual comparison with goal weight
   - Realistic week-by-week trajectory

3. **Nutrition Insights**
   - Daily calorie recommendations
   - Nutrition breakdown (Protein, Carbs, Fats)
   - Pie chart visualization of macro percentages
   - Personalized meal plan recommendations

4. **Weekly Exercise Calendar**
   - Daily activity schedule
   - Exercise duration in minutes
   - Estimated calories burned
   - Intensity levels (Low, Moderate, High)

5. **Body Composition Analysis**
   - Muscle, fat, water, and bone mass percentages
   - Pie chart visualization
   - Distribution breakdown

6. **Activity Composition**
   - Cardio, strength training, stretching, rest breakdown
   - Donut chart visualization
   - Weekly activity distribution

7. **Timeline**
   - Estimated goal achievement date
   - Timeline in weeks and months

## Tech Stack

- **Frontend Framework**: React 19.2.0
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **UI Library**: Ant Design
- **Charts**: @ant-design/charts
- **PDF Export**: jsPDF + html2canvas
- **Build Tool**: Vite
- **Linting**: ESLint

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- LLM API key (OpenAI, Google Gemini, or Anthropic Claude)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/health-ai.git
cd health-ai
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure LLM API**
```bash
cp .env.example .env.local
```

Edit `.env.local` and add your Gemini API credentials:

```
VITE_GEMINI_API_KEY=your_gemini_api_key
```

4. **Start development server**
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` directory.

