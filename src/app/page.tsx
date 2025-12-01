import { QuizContainer } from '@/components/quiz/QuizContainer';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-4xl">
        <h1 className="text-4xl font-extrabold text-center text-primary mb-2 font-headline">
          Potência Secreta
        </h1>
        <QuizContainer />
      </div>
    </main>
  );
}
