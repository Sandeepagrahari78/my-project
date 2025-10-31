import ResultsCard from '../ResultsCard';

export default function ResultsCardExample() {
  return (
    <div className="p-8 max-w-5xl">
      <ResultsCard
        score={10}
        totalQuestions={12}
        correctAnswers={10}
        incorrectAnswers={2}
        timeTaken={345}
        topicName="Calculus"
        onRetake={() => console.log('Retake quiz')}
        onHome={() => console.log('Go home')}
      />
    </div>
  );
}
