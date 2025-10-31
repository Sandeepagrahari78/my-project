import { useLocation } from "wouter";
import ResultsCard from "@/components/ResultsCard";
import { quizTopics } from "@/data/questions";

export default function Results() {
  const [location, setLocation] = useLocation();
  
  const params = new URLSearchParams(location.split('?')[1]);
  const topicId = params.get('topicId');
  const score = parseInt(params.get('score') || '0');
  const total = parseInt(params.get('total') || '0');
  const correct = parseInt(params.get('correct') || '0');
  const incorrect = parseInt(params.get('incorrect') || '0');
  const timeTaken = parseInt(params.get('time') || '0');

  const topic = quizTopics.find((t) => t.id === topicId);

  if (!topic) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Results not found</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ResultsCard
          score={score}
          totalQuestions={total}
          correctAnswers={correct}
          incorrectAnswers={incorrect}
          timeTaken={timeTaken}
          topicName={topic.title}
          onRetake={() => setLocation(`/quiz/${topicId}`)}
          onHome={() => setLocation("/")}
        />
      </div>
    </div>
  );
}
