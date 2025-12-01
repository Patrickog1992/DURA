'use server';

/**
 * @fileOverview Predicts the increase in sexual duration after using the HipnoDURA+ program for a month.
 *
 * - predictDurationIncrease - A function that predicts the duration increase.
 * - PredictDurationIncreaseInput - The input type for the predictDurationIncrease function.
 * - PredictDurationIncreaseOutput - The return type for the predictDurationIncrease function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictDurationIncreaseInputSchema = z.object({
  currentDuration: z
    .string()
    .describe(
      'How long the user currently lasts during sex (e.g., Less than 3 minutes, 3-7 minutes, 7-15 minutes, 15 minutes or more, Prefer not to answer)'
    ),
  desireToChange: z
    .array(z.string())
    .describe(
      'How the user would like to change their sex life (e.g., Dure mais tempo durante o sexo, Tenha orgasmos mais intensos, Tenha ereções mais rígidas, Melhore o controle da sua ejaculação, Outro)'
    ),
  confidenceLevel: z
    .string()
    .describe(
      'How the user feels about their sexual performance (e.g., Confiante e satisfeito, Feliz de modo geral, porém ansioso de vez em quando, De vez em quando estressado ou autoconsciente, Muitas vezes me sinto pouco confiante ou preocupado, Não quero responder)'
    ),
  stressLevel: z
    .string()
    .describe(
      'How the user would classify their level of daily stress (e.g., Muito alto, Alto, Médio, Baixo, Muito baixo)'
    ),
});
export type PredictDurationIncreaseInput = z.infer<typeof PredictDurationIncreaseInputSchema>;

const PredictDurationIncreaseOutputSchema = z.object({
  predictedDuration: z
    .string()
    .describe(
      'Predicted duration the user will last after one month of using the HipnoDURA+ program.'
    ),
});
export type PredictDurationIncreaseOutput = z.infer<typeof PredictDurationIncreaseOutputSchema>;

export async function predictDurationIncrease(
  input: PredictDurationIncreaseInput
): Promise<PredictDurationIncreaseOutput> {
  return predictDurationIncreaseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictDurationIncreasePrompt',
  input: {schema: PredictDurationIncreaseInputSchema},
  output: {schema: PredictDurationIncreaseOutputSchema},
  prompt: `Você é um especialista em hipnoterapia e, com base nas respostas do usuário, deve prever quanto tempo a mais ele durará após usar o programa HipnoDURA+ por um mês.\n\nConsidere os seguintes fatores ao fazer sua previsão:\n\n* Duração atual: {{{currentDuration}}}\n* Desejo de mudança: {{{desireToChange}}}\n* Nível de confiança: {{{confidenceLevel}}}\n* Nível de estresse: {{{stressLevel}}}\n\nCom base nesses fatores, preveja a duração que o usuário alcançará após um mês de uso do programa HipnoDURA+. Seja realista e forneça uma duração plausível.\n\nFormato de saída: \"Duração prevista: [duração]\", onde [duração] é a duração prevista. A duração deve estar em português.\n\nExemplo: \"Duração prevista: 15-20 minutos\"`,
});

const predictDurationIncreaseFlow = ai.defineFlow(
  {
    name: 'predictDurationIncreaseFlow',
    inputSchema: PredictDurationIncreaseInputSchema,
    outputSchema: PredictDurationIncreaseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {
      predictedDuration: output?.predictedDuration ?? 'Não foi possível prever a duração.',
    };
  }
);
