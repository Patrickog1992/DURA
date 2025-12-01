"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { personalizedPerformanceAssessment } from '@/ai/flows/personalized-performance-assessment';
import { predictDurationIncrease } from '@/ai/flows/predict-duration-increase';
import type { PersonalizedPerformanceAssessmentOutput } from '@/ai/flows/personalized-performance-assessment';
import type { PredictDurationIncreaseOutput } from '@/ai/flows/predict-duration-increase';
import type { FormData } from './QuizContainer';

interface LoadingViewProps {
  formData: FormData;
  onComplete: (
    analysisResult: PersonalizedPerformanceAssessmentOutput,
    predictionResult: PredictDurationIncreaseOutput
  ) => void;
}

const loadingTexts = ["Analisando suas respostas...", "Avaliando sintomas...", "Identificando causa raiz...", "Definindo seus objetivos...", "Gerando seu plano..."];

export function LoadingView({ formData, onComplete }: LoadingViewProps) {
  const [progress, setProgress] = useState(0);
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 40);

    const textInterval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % loadingTexts.length);
    }, 1000);

    const runAnalysis = async () => {
      try {
        const assessmentInput = {
          ageRange: formData.ageRange as string,
          relationshipStatus: formData.relationshipStatus as string,
          difficulties: formData.difficulties as string[],
          psychologistRecommendation: formData.psychologistRecommendation as string,
          sexDuration: formData.sexDuration as string,
          usesPills: formData.usesPills as string,
          pornFrequency: formData.pornFrequency as string,
          smokingHabits: formData.smokingHabits as string,
          stressLevel: formData.stressLevel as string,
          physicalActivity: formData.physicalActivity as string,
          decreasedDesire: formData.decreasedDesire as string,
          ejaculatesBefore: formData.ejaculatesBefore as string,
          partnerDisappointed: formData.partnerDisappointed as string,
          feelingAboutPerformance: formData.feelingAboutPerformance as string[],
          desiredDuration: formData.desiredDuration as string,
          changeLife: formData.changeLife as string[],
        };

        const predictionInput = {
          currentDuration: formData.sexDuration as string,
          desireToChange: formData.changeLife as string[],
          confidenceLevel: (formData.feelingAboutPerformance as string[]).join(', '),
          stressLevel: formData.stressLevel as string,
        };

        const [analysisResult, predictionResult] = await Promise.all([
          personalizedPerformanceAssessment(assessmentInput),
          predictDurationIncrease(predictionInput),
        ]);

        if (analysisResult && predictionResult) {
            setTimeout(() => onComplete(analysisResult, predictionResult), 1000);
        } else {
            console.error("AI analysis failed");
        }

      } catch (error) {
        console.error("Error during AI analysis:", error);
      }
    };
    
    runAnalysis();

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, [formData, onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px]">
      <div className="relative w-40 h-40">
        <motion.div
          className="w-full h-full rounded-full border-8 border-primary/20"
          aria-hidden="true"
        />
        <motion.div
          className="absolute top-0 left-0 w-full h-full rounded-full border-8 border-primary border-t-transparent"
          animate={{ rotate: 360 }}
          transition={{ loop: Infinity, duration: 1, ease: 'linear' }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-primary">
          {Math.round(progress)}%
        </div>
      </div>
      <p className="mt-8 text-xl font-semibold text-center">
        {loadingTexts[textIndex]}
      </p>
    </div>
  );
}
