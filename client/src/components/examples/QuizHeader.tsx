import QuizHeader from '../QuizHeader';

export default function QuizHeaderExample() {
  return (
    <QuizHeader
      topicName="Calculus"
      timeRemaining={450}
      currentScore={7}
      totalQuestions={12}
      onHome={() => console.log('Navigate to home')}
    />
  );
}
