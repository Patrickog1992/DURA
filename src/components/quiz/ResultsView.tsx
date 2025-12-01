"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Clock, Smile, Frown, Users, TrendingUp, SmilePlus, Heart, CheckCircle, Gift, ArrowRight } from 'lucide-react';
import { addMonths } from 'date-fns';

import type { FormData } from './QuizContainer';
import type { PersonalizedPerformanceAssessmentOutput } from '@/ai/flows/personalized-performance-assessment';
import type { PredictDurationIncreaseOutput } from '@/ai/flows/predict-duration-increase';
import { PlaceHolderImages } from '@/lib/placeholder-images';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { LineChart, Line, ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip as ChartTooltip, ReferenceLine } from 'recharts';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

interface ResultsViewProps {
  formData: FormData;
  analysis: PersonalizedPerformanceAssessmentOutput;
  prediction: PredictDurationIncreaseOutput;
}

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(15 * 60);

  useEffect(() => {
    if (timeLeft === 0) return;

    const intervalId = setInterval(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <span className="text-yellow-300 font-bold tabular-nums">
      {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
    </span>
  );
}


export function ResultsView({ formData, analysis, prediction }: ResultsViewProps) {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [clientDate, setClientDate] = useState<{currentMonth: string, nextMonth: string} | null>(null);

  useEffect(() => {
    const now = new Date();
    setClientDate({
      currentMonth: format(now, 'MMMM', { locale: ptBR }),
      nextMonth: format(addMonths(now, 1), 'MMMM', { locale: ptBR }),
    });
  }, []);

  const handleNext = () => {
    setDirection(1);
    setStep((s) => s + 1);
  };
  
  const variants = {
    enter: (direction: number) => ({ opacity: 0 }),
    center: { opacity: 1 },
    exit: (direction: number) => ({ opacity: 0 }),
  };

  const renderStep = () => {
    switch (step) {
      case 0: return <ApprovalStep analysis={analysis} onNext={handleNext} />;
      case 1: return <PerformanceChartStep onNext={handleNext} />;
      case 2: return <ForecastStep formData={formData} prediction={prediction} clientDate={clientDate} onNext={handleNext} />;
      case 3: return <IntimacyStep onNext={handleNext} />;
      case 4: return <SuccessRateStep onNext={handleNext} />;
      case 5: return <OfferStep formData={formData} clientDate={clientDate} />;
      default: return null;
    }
  };

  return (
    <div className="relative overflow-hidden">
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={step}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            opacity: { duration: 0.3, ease: 'easeInOut' },
          }}
          className="w-full"
        >
          {renderStep()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const StatCard = ({ icon, title, value, barColor, barWidth }: { icon: React.ReactNode, title: string, value: string, barColor: string, barWidth: string }) => (
    <Card className="text-center">
        <CardHeader className="pb-2">
            <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">{icon}</div>
            <CardTitle className="text-lg pt-2">{title}</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="w-full bg-muted rounded-full h-3 mb-2">
                <div className={`${barColor} h-3 rounded-full`} style={{ width: barWidth }} />
            </div>
            <p className="font-bold text-lg text-primary">{value}</p>
        </CardContent>
    </Card>
);

const ApprovalStep = ({ analysis, onNext }: { analysis: ResultsViewProps['analysis'], onNext: () => void }) => {
    const stressMap = { 'Low': 'BAIXO', 'Medium': 'MÉDIO', 'High': 'ALTO' };
    const performanceMap = { 'Low': 'BAIXO', 'Medium': 'MÉDIO', 'High': 'ALTO' };
    const confidenceMap = { 'Low': 'POUCA', 'Medium': 'MÉDIA', 'High': 'ALTA' };
    
    const confidenceValue = Math.max(10, Math.min(90, analysis.confidenceLevel || 28));

    return (
        <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-extrabold text-primary mb-2">VOCÊ FOI APROVADO E SELECIONADO PARA USAR O HIPNODURA+</h2>
            <p className="font-semibold text-lg mb-6">O que está bloqueando seu desempenho?</p>
            
            <Card className="bg-destructive/10 border-destructive text-destructive-foreground mb-8">
                <CardContent className="pt-6">
                    <div className="flex flex-col md:flex-row items-center gap-4">
                        <AlertCircle className="w-16 h-16 text-destructive" />
                        <div>
                            <h3 className="text-xl font-bold text-destructive">Confiança reduzida {confidenceValue}/100</h3>
                            <p className="text-red-800">Suas respostas mostram sinais de baixa autoestima e falta de controle. A baixa autoestima e a falta de controle está afetando sua intimidade.</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="grid md:grid-cols-3 gap-6 mb-8 text-center">
                <StatCard icon={<Clock className="w-8 h-8 text-primary"/>} title="Sua análise de desempenho" value={performanceMap[analysis.performanceLevel as keyof typeof performanceMap] || 'BAIXO'} barColor="bg-destructive" barWidth={analysis.performanceLevel === 'High' ? '90%' : analysis.performanceLevel === 'Medium' ? '50%' : '20%'} />
                <StatCard icon={<Frown className="w-8 h-8 text-primary"/>} title="Níveis de estresse" value={stressMap[analysis.stressLevel as keyof typeof stressMap] || 'ALTO'} barColor="bg-destructive" barWidth={analysis.stressLevel === 'High' ? '90%' : analysis.stressLevel === 'Medium' ? '50%' : '20%'} />
                <StatCard icon={<Smile className="w-8 h-8 text-primary"/>} title="Confiança" value={confidenceMap[analysis.performanceLevel as keyof typeof confidenceMap] || 'POUCA'} barColor="bg-destructive" barWidth={`${confidenceValue}%`} />
            </div>

            <p className="font-semibold mb-6">O programa HipnoDURA+ vai mudar positivamente todas essas áreas. Fazendo você virar um macho ALFA.</p>
            <p className="text-lg font-bold mb-4">A hipnoterapia é algo seguro para você?</p>
            <p className="mb-8">Você é um candidato ideal para a hipnoterapia para melhorar suas experiências íntimas.</p>
            
            <Button onClick={onNext} size="lg" className="font-bold">CONTINUAR</Button>
        </div>
    );
};

const PerformanceChartStep = ({ onNext }: { onNext: () => void }) => {
    const chartData = [
        { name: 'Início', 'Com HipnoDURA+': 10, 'Sem HipnoDURA+': 10 },
        { name: '1 Semana', 'Com HipnoDURA+': 30, 'Sem o programa': 11 },
        { name: '2 Semanas', 'Com HipnoDURA+': 60, 'Sem o programa': 12 },
        { name: '3 Semanas', 'Com HipnoDURA+': 80, 'Sem o programa': 12 },
        { name: '1 Mês', 'Com HipnoDURA+': 95, 'Sem o programa': 13 },
    ];

    return (
        <div className="text-center">
            <h2 className="text-xl md:text-2xl font-bold mb-2">Muitas das soluções disponíveis não tratam a causa raiz dos problemas de desempenho.</h2>
            <p className="text-muted-foreground mb-6">O desalinhamento entre a mente consciente e subconsciente, que prejudica a confiança, o controle e o bem-estar sexual no geral. A hipnoterapia é diferente.</p>
            <Card>
                <CardHeader>
                    <CardTitle>Espere um melhor bem-estar sexual</CardTitle>
                </CardHeader>
                <CardContent className="p-0 sm:p-2 md:p-4">
                    <div className="w-full h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis hide={true} domain={[0, 100]} />
                                <ChartTooltip contentStyle={{backgroundColor: 'hsl(var(--card))'}} />
                                <ReferenceLine x="Início" stroke="hsl(var(--border))" label={{ value: "Começo do programa", position: "insideBottom" }} />
                                <ReferenceLine y={95} label={{ value: "POTÊNCIA E DURAÇÃO NO MÁXIMO", fill: "hsl(var(--primary))", position: "top", fontWeight: "bold", dy: -10 }} stroke="hsl(var(--primary))" strokeDasharray="3 3" />
                                <Line type="monotone" dataKey="Com HipnoDURA+" stroke="hsl(var(--chart-1))" strokeWidth={3} dot={false} name="Com HipnoDURA+" />
                                <Line type="monotone" dataKey="Sem o programa" stroke="hsl(var(--chart-2))" strokeWidth={3} dot={false} name="Sem o programa" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex justify-center gap-6 mt-4 text-sm">
                        <div className="flex items-center gap-2"><div className="w-4 h-4 rounded-full bg-[hsl(var(--chart-1))]"></div><span>Com HipnoDURA+</span></div>
                        <div className="flex items-center gap-2"><div className="w-4 h-4 rounded-full bg-[hsl(var(--chart-2))]"></div><span>Sem o programa</span></div>
                    </div>
                </CardContent>
            </Card>
            <p className="mt-6 text-sm text-muted-foreground">De acordo com estudos clínicos, descobriu-se que a hipnoterapia trata e resolve essa falta de comunicação.</p>
            <Button onClick={onNext} size="lg" className="mt-8 font-bold">CONTINUAR</Button>
        </div>
    );
};

const ForecastStep = ({ formData, prediction, clientDate, onNext }: { formData: FormData, prediction: ResultsViewProps['prediction'], clientDate: {currentMonth: string, nextMonth: string} | null, onNext: () => void }) => {
    return (
        <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-extrabold text-primary mb-2 uppercase">DURAR MAIS ATÉ {clientDate?.nextMonth || 'o próximo mês'}</h2>
            <p className="font-semibold text-lg mb-6">92% dos homens como você relatam melhorias em suas vidas íntimas depois de concluir o programa!</p>

            <Card>
                <CardContent className="pt-6">
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
                        <div className="text-center">
                            <p className="font-bold text-lg">AGORA</p>
                            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-destructive/20 flex items-center justify-center my-2">
                                <Frown className="w-12 h-12 md:w-16 md:h-16 text-destructive" />
                            </div>
                            <p className="text-sm text-muted-foreground">{formData.sexDuration}</p>
                        </div>
                        
                        <ArrowRight className="w-8 h-8 text-muted-foreground my-4 md:my-0" />

                        <div className="text-center">
                            <p className="font-bold text-lg text-primary">COM HIPNODURA+</p>
                             <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-primary/20 flex items-center justify-center my-2">
                                <Smile className="w-12 h-12 md:w-16 md:h-16 text-primary" />
                            </div>
                            <p className="text-sm font-bold text-primary">{prediction.predictedDuration}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
            
            <p className="mt-8 font-semibold text-lg">Com base em suas respostas, prevemos que você aumentará seu tempo de duração para <span className="text-primary">{prediction.predictedDuration}</span> antes de {clientDate?.nextMonth || 'do próximo mês'}!</p>

            <Button onClick={onNext} size="lg" className="mt-8 font-bold">CONTINUAR</Button>
        </div>
    );
};


const IntimacyStep = ({ onNext }: { onNext: () => void }) => (
    <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-extrabold text-primary mb-6">Melhoria da intimidade e muito mais</h2>
        <p className="text-lg text-muted-foreground mb-8">Você irá notar melhorias nestas áreas:</p>
        <div className="grid md:grid-cols-3 gap-6">
            <Card>
                <CardHeader>
                    <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                    <CardTitle>Relacionamentos mais próximos</CardTitle>
                </CardHeader>
                <CardContent><p>9 de 10 usuários se sentem mais conectados com seus parceiros.</p></CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <TrendingUp className="w-12 h-12 text-primary mx-auto mb-4" />
                    <CardTitle>Aumento da confiança</CardTitle>
                </CardHeader>
                <CardContent><p>8 de 10 usuários experimentaram um aumento na confiança geral.</p></CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <SmilePlus className="w-12 h-12 text-primary mx-auto mb-4" />
                    <CardTitle>Melhoria do humor</CardTitle>
                </CardHeader>
                <CardContent><p>9 de 10 usuários se sentem mais conectados e satisfeitos, deixando as frustrações para trás.</p></CardContent>
            </Card>
        </div>
        <Button onClick={onNext} size="lg" className="mt-8 font-bold">CONTINUAR</Button>
    </div>
);

const SuccessRateStep = ({ onNext }: { onNext: () => void }) => {
    const image = getImage('happy-couple-smiling');
    return (
        <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-green-600 mb-4">Taxa de sucesso de 93%</h2>
            <p className="font-semibold text-lg mb-6">Com comprovação científica, verificado pelos usuários</p>
            <p className="text-muted-foreground mb-6">O Hypnozio foi desenvolvido com a ajuda dos melhores especialistas em hipnoterapia, cada um trazendo sua experiência única para garantir a eficácia de cada sessão. Pesquisas indicam que a hipnose demonstra uma incrível taxa de sucesso de 93%, superando tratamentos comportamentais e psicoterapêuticos. Descubra o poder transformador da hipnoterapia sem restrições ou riscos. Inúmeras pessoas aumentaram sua confiança no quarto com a hipnoterapia - nós o convidamos a experimentar o mesmo!</p>
            {image && (
                <div className="relative w-full h-64 rounded-lg overflow-hidden my-6">
                    <Image src={image.imageUrl} alt={image.description} fill objectFit="contain" data-ai-hint={image.imageHint} />
                </div>
            )}
            <p className="font-semibold">Desenvolvido com a ajuda dos melhores especialistas em hipnoterapia</p>
            <Button onClick={onNext} size="lg" className="mt-8 font-bold">CONTINUAR</Button>
        </div>
    );
};

const OfferStep = ({ formData, clientDate }: { formData: ResultsViewProps['formData'], clientDate: {currentMonth: string, nextMonth: string} | null }) => {
    const beforeImage = getImage('sad-man');
    const afterImage = getImage('happy-man');
    const testimonials = [
        { 
            img: getImage('testimonial-2'),
            text: '"Nunca pensei que fosse mental. Em duas semanas a diferença era gritante. Eu tava no controle de novo. Recomendo demais!"'
        },
        { 
            img: getImage('testimonial-3'),
            text: '"Eu já tava quase desistindo, achava que era a idade. Esse método salvou meu casamento, sem brincadeira."'
        },
        { 
            img: getImage('testimonial-4'),
            text: '"A melhor parte é que não preciso de remédio. É só ouvir o áudio e a mágica acontece. Minha confiança tá nas alturas."'
        }
    ].filter(t => t.img) as {img: NonNullable<ReturnType<typeof getImage>>, text: string}[];

    return (
        <div className="text-left space-y-12">
            <div className="bg-destructive text-destructive-foreground text-center p-4 rounded-lg">
                <h2 className="text-xl md:text-2xl font-bold">VOCÊ ACABA DE GANHAR 60% DE DESCONTO</h2>
                <p className="text-lg">VÁLIDO SOMENTE EM: <CountdownTimer /></p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-start">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-center">Antes do HipnoDURA+</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                        {beforeImage && <div className="relative w-full h-48 mb-4"><Image src={beforeImage.imageUrl} alt={beforeImage.description} fill objectFit="contain" className="rounded-md" data-ai-hint={beforeImage.imageHint} /></div>}
                        <ul className="space-y-2 text-left list-disc list-inside text-muted-foreground">
                            <li>Ansiedade e pressão na hora H</li>
                            <li>Baixo controle do tempo</li>
                            <li>Autoconfiança abalada</li>
                            <li>Falta de conexão e presença</li>
                        </ul>
                    </CardContent>
                </Card>
                <Card className="border-primary border-2">
                     <CardHeader>
                        <CardTitle className="text-center text-primary">Depois do HipnoDURA+</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                        {afterImage && <div className="relative w-full h-48 mb-4"><Image src={afterImage.imageUrl} alt={afterImage.description} fill objectFit="contain" className="rounded-md" data-ai-hint={afterImage.imageHint} /></div>}
                        <ul className="space-y-2 text-left list-disc list-inside">
                            <li>Controle total do ritmo</li>
                            <li>Maior resistência e duração</li>
                            <li>Confiança renovada</li>
                            <li>Prazer muito mais intenso</li>
                        </ul>
                    </CardContent>
                </Card>
            </div>

            <div>
                <h3 className="text-xl font-bold text-center mb-4">Volte a ser tratado como um homem de verdade…</h3>
                <ul className="space-y-3">
                    {[
                        "Redescubra o orgulho de saber que consegue comandar a situação na hora H",
                        "Sinta sua confiança voltando conforme você dura mais e assume o controle",
                        "Acorde leve, seguro e com a sensação de estar no seu auge novamente",
                        "Perca o medo de falhar e volte a aproveitar o momento sem ansiedade",
                        "Escute dela: “O que você fez? Você está muito mais potente!”"
                    ].map(item => <li key={item} className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-green-500 mt-1 shrink-0" /><span>{item}</span></li>)}
                </ul>
            </div>

            <Card className="bg-primary/5">
                <CardHeader>
                    <CardTitle className="text-primary">Seu plano personalizado</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p><strong>Idade:</strong> {formData.ageRange}</p>
                    <p><strong>Objetivo de tempo de duração:</strong> {formData.desiredDuration}</p>
                    <p><strong>Objetivo:</strong> {(formData.changeLife as string[]).join(', ')}</p>
                    <div className="space-y-3 pt-4">
                        <p><strong>Semana 1:</strong> Destrua a ansiedade de desempenho e elimine imediatamente as tensões que sabotam sua potência.</p>
                        <p><strong>Semana 2:</strong> Amplifique sua sensibilidade física e prenda sua mente no momento — sem distrações, sem falhas.</p>
                        <p><strong>Semana 3:</strong> Domine sua estimulação, assuma o controle total do ritmo e pare de perder o comando na hora H.</p>
                        <p><strong>Semana 4:</strong> Silencie o excesso de pensamentos, desbloqueie sua confiança máxima e consolide um desempenho que só melhora.</p>
                    </div>
                </CardContent>
            </Card>

            <Card className="border-2 border-green-500 shadow-lg shadow-green-500/20">
                <CardHeader><CardTitle className="text-center text-primary">O QUE VOCÊ VAI RECEBER</CardTitle></CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <h4 className="font-bold text-lg text-green-600">Oferta Especial Personalizada</h4>
                        <p><strong>Método HipnoDURA+ – Acesso Vitalício:</strong> Sessões de auto-hipnose guiada desenvolvidas para reprogramar sua mente e recuperar seu controle, potência e resistência sexual.</p>
                        <ul className="list-disc list-inside mt-2 pl-4 space-y-1">
                            <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-500 shrink-0" /><span>Reprogramação dos Gatilhos Mentais de Falha</span></li>
                            <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-500 shrink-0" /><span>Controle de Estimulação e Ritmo</span></li>
                            <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-500 shrink-0" /><span>Resultados Reais e Evolutivos</span></li>
                        </ul>
                    </div>
                     <div>
                        <h4 className="font-bold text-lg">BÔNUS EXCLUSIVOS (por tempo limitado):</h4>
                        <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                            <li className="flex items-center gap-2"><Gift className="w-4 h-4 text-accent shrink-0" /><span className="font-semibold text-foreground">Áudio “Controle Total no Momento H”</span> (VALOR: R$ 67,00)</li>
                            <li className="flex items-center gap-2"><Gift className="w-4 h-4 text-accent shrink-0" /><span className="font-semibold text-foreground">E-book “Desbloqueio da Potência Masculina”</span> (VALOR: R$ 47,00)</li>
                            <li className="flex items-center gap-2"><Gift className="w-4 h-4 text-accent shrink-0" /><span className="font-semibold text-foreground">Sessão Extra “Ansiedade Zero”</span> (VALOR: R$ 57,00)</li>
                            <li className="flex items-center gap-2"><Gift className="w-4 h-4 text-accent shrink-0" /><span className="font-semibold text-foreground">Guia “Domínio do Ritmo e Resistência”</span> (VALOR: R$ 67,00)</li>
                            <li className="flex items-center gap-2"><Gift className="w-4 h-4 text-accent shrink-0" /><span className="font-semibold text-foreground">Grupo VIP de Evolução Masculina – Acesso Vitalício</span> (VALOR: R$ 197,00)</li>
                        </ul>
                    </div>
                    <div className="text-center bg-green-100 dark:bg-green-900/30 p-4 rounded-lg">
                        <p className="font-bold">VALOR TOTAL DOS BÔNUS: <span className="line-through">R$ 435,00</span></p>
                        <p className="text-lg font-extrabold text-green-700 dark:text-green-400">HOJE: TOTALMENTE GRÁTIS JUNTO COM O MÉTODO HIPNODURA+!</p>
                    </div>
                     <div className="text-center space-y-2">
                        <p className="text-lg">de <span className="line-through text-red-500">R$ 197,00</span> por apenas</p>
                        <p className="text-5xl font-extrabold text-green-600">R$ 47,00</p>
                        <p className="font-semibold">Pagamento Único</p>
                     </div>
                     <Button size="lg" className="w-full font-bold text-lg h-14 bg-green-500 hover:bg-green-600 text-white animate-pulse-strong">QUERO MEU PLANO AGORA</Button>
                </CardContent>
            </Card>

            <div>
                <h3 className="text-xl font-bold text-center mb-4">Compare os Custos Para Aumentar o Desempenho Sexual:</h3>
                <ul className="space-y-2 text-sm">
                    <li><strong>• Viagra / Cialis (1 mês):</strong> R$ 300 – R$ 600. Efeito temporário, dependência e efeitos colaterais.</li>
                    <li><strong>• Tratamentos em clínicas masculinas:</strong> R$ 1.000 – R$ 5.000. Sessões invasivas, dolorosas e sem garantia real.</li>
                    <li><strong>• Terapia sexual tradicional:</strong> R$ 400 por sessão. Resultados lentos, exige meses indo toda semana.</li>
                    <li><strong>• Injeções penianas:</strong> R$ 600 por aplicação. Dolorosas, arriscadas e efeito curto.</li>
                </ul>
                <p className="mt-4 font-semibold text-center text-primary">A mesma potência, controle e confiança — sem remédios, sem riscos e sem gastar uma fortuna.</p>
            </div>

            <div className="text-center bg-primary text-primary-foreground p-6 rounded-lg">
                <p className="text-lg font-semibold">🎧 Reprograme sua mente. Dure mais. Controle seu ritmo. Sinta a diferença desde a primeira sessão.</p>
                <p className="text-2xl font-bold mt-2">🧠 Auto-Hipnose para Potência Sexual (MÉTODO COMPLETO): R$ 47,00</p>
            </div>

            <div>
                <h3 className="text-xl font-bold text-center mb-4">ALGUMAS TRANSFORMAÇÕES COM O HIPNODURA+</h3>
                <Carousel
                    opts={{ loop: true, align: "start" }}
                    plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
                    className="w-full"
                >
                    <CarouselContent className="-ml-4">
                        <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3">
                                <div className="p-1">
                                    <Card>
                                        <CardContent className="flex flex-col aspect-square p-4">
                                            <div className="relative flex-grow w-full mb-4">
                                                <Image src="https://i.imgur.com/tBgJKYL.jpeg" alt="User testimonial screenshot 2" fill className="rounded-lg object-contain" data-ai-hint="social media testimonial" />
                                            </div>
                                            <blockquote className="text-sm text-center italic text-muted-foreground">
                                                "Nunca pensei que fosse mental. Em duas semanas a diferença era gritante. Eu tava no controle de novo. Recomendo demais!"
                                            </blockquote>
                                        </CardContent>
                                    </Card>
                                </div>
                            </CarouselItem><CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3">
                                <div className="p-1">
                                    <Card>
                                        <CardContent className="flex flex-col aspect-square p-4">
                                            <div className="relative flex-grow w-full mb-4">
                                                <Image src="https://i.imgur.com/fPRKetm.jpeg" alt="User testimonial screenshot 3" fill className="rounded-lg object-contain" data-ai-hint="social media testimonial" />
                                            </div>
                                            <blockquote className="text-sm text-center italic text-muted-foreground">
                                                "Eu já tava quase desistindo, achava que era a idade. Esse método salvou meu casamento, sem brincadeira."
                                            </blockquote>
                                        </CardContent>
                                    </Card>
                                </div>
                            </CarouselItem><CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3">
                                <div className="p-1">
                                    <Card>
                                        <CardContent className="flex flex-col aspect-square p-4">
                                            <div className="relative flex-grow w-full mb-4">
                                                <Image src="https://i.imgur.com/go7d1Ms.jpeg" alt="User testimonial screenshot 4" fill className="rounded-lg object-contain" data-ai-hint="social media testimonial" />
                                            </div>
                                            <blockquote className="text-sm text-center italic text-muted-foreground">
                                                "A melhor parte é que não preciso de remédio. É só ouvir o áudio e a mágica acontece. Minha confiança tá nas alturas."
                                            </blockquote>
                                        </CardContent>
                                    </Card>
                                </div>
                            </CarouselItem>
                    </CarouselContent>
                    <CarouselPrevious className="hidden sm:flex" />
                    <CarouselNext className="hidden sm:flex" />
                </Carousel>
            </div>

            <div>
                 <h3 className="text-xl font-bold text-center mb-4">Como funciona?</h3>
                 <div className="grid md:grid-cols-4 gap-4 text-center">
                     {[
                         {step: 1, text: "Encontre um lugar tranquilo onde você possa relaxar"},
                         {step: 2, text: "Acesse a gravação na nossa área de membros"},
                         {step: 3, text: "Ouça uma sessão de 20 minutos por dia"},
                         {step: 4, text: "Comece a aproveitar os primeiros resultados em apenas uma semana"}
                     ].map((item, index) => (
                        <Card key={index}>
                            <CardHeader>
                                <CardTitle className="text-primary">{index + 1}</CardTitle>
                            </CardHeader>
                            <CardContent><p>{item.text}</p></CardContent>
                        </Card>
                     ))}
                 </div>
                 <div className="text-center mt-8">
                    <Button size="lg" className="w-full max-w-md font-bold text-lg h-14 bg-green-500 hover:bg-green-600 text-white animate-pulse-strong">QUERO O HIPNODURA+</Button>
                 </div>
            </div>

            <div className="text-center border-dashed border-2 border-primary p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-2">GARANTIA DE 7 DIAS</h3>
                <p>Sua satisfação é nossa prioridade. Se por qualquer motivo você não estiver 100% satisfeito com o Método HipnoDURA+ nos primeiros 7 dias, basta nos enviar um e-mail. Devolveremos todo o seu dinheiro, sem perguntas.</p>
            </div>

            <div>
                <h3 className="text-xl font-bold text-center mb-4">Perguntas Frequentes</h3>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>O que é auto-hipnose?</AccordionTrigger>
                        <AccordionContent>A auto-hipnose é uma forma de hipnose que você pratica em si mesmo. É um estado natural de foco profundo, semelhante à meditação, que permite que sua mente subconsciente seja mais receptiva a sugestões positivas para mudança.</AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>É seguro?</AccordionTrigger>
                        <AccordionContent>Sim, a hipnoterapia e a auto-hipnose são consideradas extremamente seguras quando praticadas corretamente. Você está sempre no controle e não pode ser forçado a fazer nada contra sua vontade. Nosso programa é desenvolvido por especialistas para garantir sua segurança e bem-estar.</AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>Preciso de algum equipamento especial?</AccordionTrigger>
                        <AccordionContent>Não. Tudo que você precisa é de um lugar tranquilo onde não seja interrompido por cerca de 20 minutos e um dispositivo para ouvir os áudios (fone de ouvido é recomendado para melhor imersão).</AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger>Em quanto tempo verei resultados?</AccordionTrigger>
                        <AccordionContent>Muitos usuários relatam sentir-se mais relaxados e confiantes desde a primeira semana. Melhorias significativas no desempenho e controle geralmente são notadas dentro de 2 a 4 semanas de uso consistente do programa.</AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-5">
                        <AccordionTrigger>E se não funcionar para mim?</AccordionTrigger>
                        <AccordionContent>Oferecemos uma garantia de satisfação de 7 dias. Se você não estiver completamente satisfeito com os resultados, basta nos contatar dentro de 7 dias para um reembolso total, sem complicações.</AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
    );
};
