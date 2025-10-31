import QuizNavigation from '../QuizNavigation';

export default function QuizNavigationExample() {
  return (
    <div className="p-8 max-w-4xl">
      <QuizNavigation
        currentQuestion={5}
        totalQuestions={12}
        hasAnswer={true}
        showFeedback={true}
        onPrevious={() => console.log('Previous question')}
        onNext={() => console.log('Next question')}
        onSubmit={() => console.log('Submit quiz')}
      />
    </div>
  );
}
