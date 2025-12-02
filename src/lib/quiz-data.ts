import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

type QuizStepType = 'info' | 'radio' | 'checkbox';

export interface QuizStep {
  id: string;
  type: QuizStepType;
  title: string;
  description?: string;
  options?: string[];
  buttonText: string;
  image?: ImagePlaceholder;
  isFinalQuestion?: boolean;
}

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

export const quizSteps: QuizStep[] = [
  {
    id: 'intro',
    type: 'info',
    title: 'Aumente sua potência sexual e desempenho em poucos minutos por dia usando apenas auto-hipnose.',
    description: 'Descubra o segredo mental capaz de multiplicar sua potência sexual e eliminar qualquer falha na cama usando apenas auto-hipnose.',
    buttonText: 'QUERO ASSUMIR O CONTROLE',
    image: getImage('man-meditating'),
  },
  {
    id: 'ageRange',
    type: 'radio',
    title: 'Quantos anos você tem?',
    options: ['18-30', '31-40', '41-50', '51-60', '61-70', '70+'],
    buttonText: 'Continuar',
  },
  {
    id: 'relationshipStatus',
    type: 'radio',
    title: 'Você está em um relacionamento?',
    options: ['Casado', 'Saindo com alguém', 'Solteiro', 'Outro'],
    buttonText: 'Continuar',
  },
  {
    id: 'difficulties',
    type: 'checkbox',
    title: 'Você está passando por quais dificuldades no momento?',
    description: 'Você pode selecionar a quantidade que quiser',
    options: [
      'Dificuldade de durar mais tempo durante o sexo',
      'Orgasmo com baixa intensidade',
      'Problemas com ereção',
      'Ejaculação difícil de controlar',
      'Outro',
    ],
    buttonText: 'Continuar',
  },
  {
    id: 'psychologistRecommendation',
    type: 'radio',
    title: 'Um número cada vez maior de profissionais da psicologia recomenda o HipnoDURA +. Você recebeu recomendação de um(a) psicólogo(a)?',
    options: ['Sim', 'Não'],
    buttonText: 'Continuar',
  },
  {
    id: 'info-jeferson',
    type: 'info',
    title: 'Veja o depoimento do Jeferson após 1 mês usando o programa HipnoDURA +',
    description: '"Mano, vou ser sincero... eu tava quase desistindo. Minha confiança tava no lixo, e na cama era só frustração. Já tinha gastado uma grana com uns remédios que não adiantavam nada. Quando vi esse negócio de hipnose, achei que era papo furado, mas tava desesperado. Em uma semana eu já senti a diferença. Agora? Sou outro homem. O bagulho funciona mesmo, pode confiar."',
    buttonText: 'CONTINUAR',
    image: getImage('testimonial-jeferson'),
  },
  {
    id: 'info-2',
    type: 'info',
    title: 'A hipnoterapia oferece técnicas eficazes para você gerenciar e superar desafios relacionados ao desempenho, derrubar barreiras mentais, aumentar a confiança e melhorar o controle, resultando em melhores experiências sexuais.',
    description: 'Vamos saber mais sobre você e sua experiência.',
    buttonText: 'CONTINUAR',
    image: getImage('happy-couple-bed'),
  },
  {
    id: 'sexDuration', // Mapped to currentDuration for AI
    type: 'radio',
    title: 'Quanto tempo o sexo dura para você?',
    options: ['Menos de 3 minutos', '3-7 minutos', '7-15 minutos', '15 minutos ou mais', 'Prefiro não responder'],
    buttonText: 'Continuar',
  },
  {
    id: 'usesPills',
    type: 'radio',
    title: 'Você tem usado pílulas/remédios para mejorar sua vida sexual?',
    options: ['Sim, o tempo todo', 'Tomo algo do tipo de vez em quando', 'Raramente', 'Não, nunca', 'Não quero responder'],
    buttonText: 'Continuar',
  },
  {
    id: 'pornFrequency',
    type: 'radio',
    title: 'Com qual frequência você assiste pornografia?',
    options: ['Diariamente', 'Várias vezes por semana', 'Várias vezes por mês', 'Nunca', 'Não quero responder'],
    buttonText: 'Continuar',
  },
  {
    id: 'info-3',
    type: 'info',
    title: 'A hipnoterapia ajuda a lidar com a ejaculação precoce e os problemas de desempenho. Ela acessa o seu subconsciente e reformula padrões prejudiciais, estimulando sua confiança e controle.',
    description: 'Assim, você gerencia respostas e desenvolve reações mais saudáveis e fortalecedoras.',
    buttonText: 'CONTINUAR',
    image: getImage('brain-illustration'),
  },
  {
    id: 'smokingHabits',
    type: 'radio',
    title: 'Você fuma?',
    options: ['Sim, regularmente', 'Sim, de vez em quando', 'Não, eu parei', 'Não, eu nunca fumei'],
    buttonText: 'Continuar',
  },
  {
    id: 'stressLevel',
    type: 'radio',
    title: 'Como você classificaria seu nível de estresse diário?',
    options: ['Muito alto', 'Alto', 'Médio', 'Baixo', 'Muito baixo'],
    buttonText: 'Continuar',
  },
  {
    id: 'physicalActivity',
    type: 'radio',
    title: 'Você pratica atividade física?',
    options: ['Sim, frequentemente', 'Sim, de vez em quando', 'Não, mas quero começar', 'Não, prefiro levar uma vida mais relaxada'],
    buttonText: 'Continuar',
  },
  {
    id: 'decreasedDesire',
    type: 'radio',
    title: 'Você notou uma diminuição do seu desejo sexual ao longo do tempo?',
    options: ['Sim, significativamente', 'Sim, de certa forma', 'Não, continua a mesma coisa', 'Não, na verdade, aumentou', 'Não quero responder'],
    buttonText: 'Continuar',
  },
  {
    id: 'ejaculatesBefore',
    type: 'radio',
    title: 'Você ejacula antes do que gostaria?',
    options: ['Sim', 'Algumas vezes', 'Não', 'Não quero responder'],
    buttonText: 'Continuar',
  },
  {
    id: 'partnerDisappointed',
    type: 'radio',
    title: 'Você está sentindo que sua parceira está decepcionada com o seu desempenho?',
    options: ['Sim', 'Algumas vezes', 'Eu não sei', 'Não', 'Não quero responder'],
    buttonText: 'Continuar',
  },
  {
    id: 'info-4',
    type: 'info',
    title: 'Muitos homens enfrentam problemas de desempenho sexual causados por barreiras emocionais e experiências do passado. A hipnoterapia ajuda a lidar com esses problemas subjacentes e a melhorar a experiência sexual no geral.',
    description: 'A hipnose melhora o desempenho sexual por meio da demolição de barreiras mentais e da construção de confiança. Ela reprograma padrões de pensamento negativos, proporcionando mais controle, conforto e satisfação.',
    buttonText: 'CONTINUAR',
    image: getImage('confident-man'),
  },
  {
    id: 'feelingAboutPerformance', // Mapped to confidenceLevel for AI
    type: 'checkbox',
    title: 'Como você se sente sobre seu desempenho sexual?',
    description: 'Você pode selecionar a quantidade que quiser',
    options: [
      'Confiante e satisfeito',
      'Feliz de modo geral, porém ansioso de vez em quando',
      'De vez em quando estressado ou autoconsciente',
      'Muitas vezes me sinto pouco confiante ou preocupado',
      'Não quero responder',
    ],
    buttonText: 'Continuar',
  },
  {
    id: 'desiredDuration',
    type: 'radio',
    title: 'Quanto tempo você gostaria de durar com sua parceira?',
    options: ['10 minutos', '15 minutos', '20 minutos', '25 minutos', '30 minutos ou mais'],
    buttonText: 'Continuar',
  },
  {
    id: 'changeLife', // Mapped to desireToChange for AI
    type: 'checkbox',
    title: 'Como você gostaria de mudar sua vida sexual?',
    description: 'Você pode selecionar a quantidade que quiser',
    options: [
      'Dure mais tempo durante o sexo',
      'Tenha orgasmos mais intensos',
      'Tenha ereções mais rígidas',
      'Melhore o controle da sua ejaculação',
      'Outro',
    ],
    buttonText: 'Continuar',
    isFinalQuestion: true,
  },
];
