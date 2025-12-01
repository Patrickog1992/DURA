"use client";

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import type { QuizStep } from '@/lib/quiz-data';
import { quizSteps } from '@/lib/quiz-data';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import type { FormData } from './QuizContainer';

interface QuizViewProps {
  onComplete: (data: FormData) => void;
}

export function QuizView({ onComplete }: QuizViewProps) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({});

  const currentStep = quizSteps[step];
  const progress = ((step + 1) / quizSteps.length) * 100;

  const handleNext = () => {
    if (step < quizSteps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete(formData);
    }
  };

  const handleRadioChange = (value: string) => {
    const newFormData = { ...formData, [currentStep.id]: value };
    setFormData(newFormData);
    setTimeout(handleNext, 300);
  };

  const handleCheckboxChange = (option: string, checked: boolean) => {
    const currentValues = (formData[currentStep.id] as string[]) || [];
    const newValues = checked
      ? [...currentValues, option]
      : currentValues.filter((item) => item !== option);
    setFormData({ ...formData, [currentStep.id]: newValues });
  };
  
  const isContinueDisabled = currentStep.type === 'checkbox' && (!formData[currentStep.id] || (formData[currentStep.id] as string[]).length === 0);

  const variants = {
    enter: { opacity: 0, scale: 0.95 },
    center: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
  };

  return (
    <div className="relative overflow-hidden">
      <Progress value={progress} className="absolute top-0 left-0 w-full h-2" />
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={step}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            opacity: { duration: 0.3, ease: 'easeInOut' },
            scale: { duration: 0.3, ease: 'easeInOut' },
          }}
          className="w-full"
        >
          <div className="flex flex-col items-center text-center py-8 px-4 min-h-[400px]">
            
            {currentStep.id === 'intro' ? (
              <>
                <h2 className="text-xl md:text-2xl font-bold mb-4 font-headline">{currentStep.title}</h2>
                {currentStep.image && (
                  <div className="relative w-full h-56 md:h-64 my-4 rounded-lg overflow-hidden">
                    <Image
                      src={currentStep.image.imageUrl}
                      alt={currentStep.image.description}
                      layout="fill"
                      objectFit="contain"
                      data-ai-hint={currentStep.image.imageHint}
                      className="transform hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                {currentStep.description && <p className="text-muted-foreground mb-6">{currentStep.description}</p>}
              </>
            ) : (
              <>
                <h2 className="text-xl md:text-2xl font-bold mb-4 font-headline">{currentStep.title}</h2>
                {currentStep.description && <p className="text-muted-foreground mb-6">{currentStep.description}</p>}
                {currentStep.image && (
                  <div className="relative w-full h-56 md:h-64 my-4 rounded-lg overflow-hidden">
                    <Image
                      src={currentStep.image.imageUrl}
                      alt={currentStep.image.description}
                      layout="fill"
                      objectFit="contain"
                      data-ai-hint={currentStep.image.imageHint}
                      className="transform hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
              </>
            )}


            {currentStep.type === 'radio' && (
              <RadioGroup onValueChange={handleRadioChange} className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-md">
                {currentStep.options?.map((option) => (
                  <Label
                    key={option}
                    className={cn(
                      "flex items-center justify-center p-4 border rounded-lg cursor-pointer transition-all duration-200",
                      "hover:bg-primary/10 hover:border-primary",
                      formData[currentStep.id] === option && "bg-primary/20 border-primary shadow-md"
                    )}
                  >
                    <RadioGroupItem value={option} className="sr-only" />
                    <span>{option}</span>
                  </Label>
                ))}
              </RadioGroup>
            )}

            {currentStep.type === 'checkbox' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-md">
                {currentStep.options?.map((option) => (
                  <Label key={option} className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-primary/10 transition-colors">
                    <Checkbox
                      id={option}
                      checked={(formData[currentStep.id] as string[])?.includes(option)}
                      onCheckedChange={(checked) => handleCheckboxChange(option, !!checked)}
                      className="mt-1"
                    />
                    <div className="grid gap-1.5 leading-none text-left">
                      <span className="font-medium">{option}</span>
                    </div>
                  </Label>
                ))}
              </div>
            )}

            {(currentStep.type === 'info' || currentStep.type === 'checkbox') && (
              <Button onClick={handleNext} size="lg" className="mt-8 font-bold" disabled={isContinueDisabled} variant="default">
                {currentStep.buttonText}
              </Button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
