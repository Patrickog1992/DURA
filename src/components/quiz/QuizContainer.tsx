"use client";

import { useState } from 'react';
import { LoadingView } from './LoadingView';
import { QuizView } from './QuizView';
import { ResultsView } from './ResultsView';
import type { PersonalizedPerformanceAssessmentOutput } from '@/ai/flows/personalized-performance-assessment';
import type { PredictDurationIncreaseOutput } from '@/ai/flows/predict-duration-increase';

export type FormData = {
  [key: string]: string | string[];
};

export function QuizContainer() {
  const [view, setView] = useState<'quiz' | 'loading' | 'results'>('quiz');
  const [formData, setFormData] = useState<FormData>({});
  const [analysis, setAnalysis] = useState<PersonalizedPerformanceAssessmentOutput | null>(null);
  const [prediction, setPrediction] = useState<PredictDurationIncreaseOutput | null>(null);

  const handleQuizComplete = (data: FormData) => {
    setFormData(data);
    setView('loading');
  };

  const handleAnalysisComplete = (
    analysisResult: PersonalizedPerformanceAssessmentOutput,
    predictionResult: PredictDurationIncreaseOutput
  ) => {
    setAnalysis(analysisResult);
    setPrediction(predictionResult);
    setView('results');
  };

  const renderContent = () => {
    switch (view) {
      case 'quiz':
        return <QuizView onComplete={handleQuizComplete} />;
      case 'loading':
        return <LoadingView formData={formData} onComplete={handleAnalysisComplete} />;
      case 'results':
        if (analysis && prediction) {
          return <ResultsView formData={formData} analysis={analysis} prediction={prediction} />;
        }
        // Fallback or error view
        return <div>Ocorreu um erro ao analisar seus resultados.</div>;
      default:
        return <QuizView onComplete={handleQuizComplete} />;
    }
  };

  return (
    <div className="bg-card text-card-foreground rounded-xl shadow-2xl p-6 md:p-10 w-full transition-all duration-500">
      {renderContent()}
    </div>
  );
}
