'use server';

/**
 * @fileOverview Generates a personalized performance assessment based on quiz responses.
 *
 * - personalizedPerformanceAssessment - A function that generates the assessment.
 * - PersonalizedPerformanceAssessmentInput - The input type for the personalizedPerformanceAssessment function.
 * - PersonalizedPerformanceAssessmentOutput - The return type for the personalizedPerformanceAssessment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedPerformanceAssessmentInputSchema = z.object({
  ageRange: z
    .string()
    .describe('The age range of the user (e.g., 18-30, 31-40).'),
  relationshipStatus: z
    .string()
    .describe('The relationship status of the user (e.g., Married, Single).'),
  difficulties: z
    .array(z.string())
    .describe(
      'An array of difficulties the user is experiencing (e.g., Difficulty lasting longer, Problems with erection).' // Corrected typo here
    ),
  psychologistRecommendation: z
    .string()
    .describe('Whether the user received a recommendation from a psychologist (Yes/No).'),
  sexDuration: z
    .string()
    .describe('How long sex lasts for the user (e.g., Less than 3 minutes, 3-7 minutes).'),
  usesPills: z
    .string()
    .describe(
      'Whether the user uses pills/remedies to improve their sex life (e.g., Yes, all the time, Rarely).' // Fixed grammar
    ),
  pornFrequency: z
    .string()
    .describe('How often the user watches pornography (e.g., Daily, Never).'),
  smokingHabits: z
    .string()
    .describe('The smoking habits of the user (e.g., Yes, regularly, No, I never smoked).'),
  stressLevel: z
    .string()
    .describe('The daily stress level of the user (e.g., Very high, Low).'),
  physicalActivity: z
    .string()
    .describe(
      'Whether the user practices physical activity (e.g., Yes, frequently, No, I prefer a more relaxed life).' // Fixed grammar
    ),
  decreasedDesire: z
    .string()
    .describe('Whether the user has noticed a decrease in sexual desire (e.g., Yes, significantly, No).'),
  ejaculatesBefore: z
    .string()
    .describe('Whether the user ejaculates sooner than they would like (e.g., Yes, Sometimes, No).'),
  partnerDisappointed: z
    .string()
    .describe(
      'Whether the user feels their partner is disappointed with their performance (e.g., Yes, Sometimes, I dont know).' // Fixed grammar
    ),
  feelingAboutPerformance: z
    .array(z.string())
    .describe(
      'How the user feels about their sexual performance (e.g., Confident and satisfied, Often feel unconfident).' // Fixed grammar
    ),
  desiredDuration: z
    .string()
    .describe('How long the user would like to last with their partner (e.g., 10 minutes, 30 minutes or more).'),
  changeLife: z
    .array(z.string())
    .describe(
      'How the user would like to change their sex life (e.g., Last longer during sex, Have more intense orgasms).' // Fixed grammar
    ),
});

export type PersonalizedPerformanceAssessmentInput = z.infer<
  typeof PersonalizedPerformanceAssessmentInputSchema
>;

const PersonalizedPerformanceAssessmentOutputSchema = z.object({
  confidenceLevel: z
    .number()
    .describe('The user confidence level on a scale of 0 to 100.'),
  stressLevel: z
    .string()
    .describe('The stress level of the user (Low, Medium, High).'),
  performanceLevel: z
    .string()
    .describe('The performance level of the user (Low, Medium, High).'),
  recommendation: z.string().describe('A personalized recommendation for the user.'),
});

export type PersonalizedPerformanceAssessmentOutput = z.infer<
  typeof PersonalizedPerformanceAssessmentOutputSchema
>;

export async function personalizedPerformanceAssessment(
  input: PersonalizedPerformanceAssessmentInput
): Promise<PersonalizedPerformanceAssessmentOutput> {
  return personalizedPerformanceAssessmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedPerformanceAssessmentPrompt',
  input: {schema: PersonalizedPerformanceAssessmentInputSchema},
  output: {schema: PersonalizedPerformanceAssessmentOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized assessments of sexual performance and confidence levels based on quiz responses.

  Analyze the following quiz responses and provide a personalized assessment, including:

  - confidenceLevel: A numerical value (0-100) representing the user's confidence level based on their responses.
  - stressLevel: A string (Low, Medium, High) indicating the user's stress level.
  - performanceLevel: A string (Low, Medium, High) indicating the user's sexual performance level.
  - recommendation: A concise and encouraging personalized recommendation explaining how the HipnoDURA+ program can address their specific challenges.

  Here are the user's quiz responses:

  Age Range: {{{ageRange}}}
  Relationship Status: {{{relationshipStatus}}}
  Difficulties: {{#each difficulties}}{{{this}}}, {{/each}}
  Psychologist Recommendation: {{{psychologistRecommendation}}}
  Sex Duration: {{{sexDuration}}}
  Uses Pills: {{{usesPills}}}
  Porn Frequency: {{{pornFrequency}}}
  Smoking Habits: {{{smokingHabits}}}
  Stress Level: {{{stressLevel}}}
  Physical Activity: {{{physicalActivity}}}
  Decreased Desire: {{{decreasedDesire}}}
  Ejaculates Before: {{{ejaculatesBefore}}}
  Partner Disappointed: {{{partnerDisappointed}}}
  Feeling About Performance: {{#each feelingAboutPerformance}}{{{this}}}, {{/each}}
  Desired Duration: {{{desiredDuration}}}
  Change Life: {{#each changeLife}}{{{this}}}, {{/each}}
  \n\
  Ensure the output is formatted as a JSON object matching the schema.
  `,
});

const personalizedPerformanceAssessmentFlow = ai.defineFlow(
  {
    name: 'personalizedPerformanceAssessmentFlow',
    inputSchema: PersonalizedPerformanceAssessmentInputSchema,
    outputSchema: PersonalizedPerformanceAssessmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
