import Image from 'next/image';
import { QuizContainer } from '@/components/quiz/QuizContainer';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-4xl flex flex-col items-center">
        <Image
          src="https://i.imgur.com/qCa9DCR.jpeg"
          alt="Logo"
          width={100}
          height={100}
          className="mb-8"
        />
        <QuizContainer />
      </div>
    </main>
  );
}
