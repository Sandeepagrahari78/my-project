import { useState, useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import { quizTopics } from "@/data/questions";
import QuizHeader from "@/components/QuizHeader";
import ProgressBar from "@/components/ProgressBar";
import QuestionCard from "@/components/QuestionCard";
import QuizNavigation from "@/components/QuizNavigation";
import { Button } from "@/components/ui/button";

export default function Quiz() {
  const [, params] = useRoute("/quiz/:topicId");
  const [, setLocation] = useLocation();
  const topicId = params?.topicId;

  const topic = quizTopics.find((t) => t.id === topicId);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    new Array(topic?.questions.length || 0).fill(null)
  );
  const [showFeedback, setShowFeedback] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(600);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!topic) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Topic not found</h2>
          <Button onClick={() => setLocation("/")}>Go Home</Button>
        </div>
      </div>
    );
  }

  const currentQuestion = topic.questions[currentQuestionIndex];
  const score = selectedAnswers.reduce(
    (acc: number, answer, idx) => acc + (answer === topic.questions[idx].correctAnswer ? 1 : 0),
    0
  );

  const handleSelectAnswer = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = answerIndex;
    setSelectedAnswers(newAnswers);
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (currentQuestionIndex < topic.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setShowFeedback(selectedAnswers[currentQuestionIndex + 1] !== null);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setShowFeedback(selectedAnswers[currentQuestionIndex - 1] !== null);
    }
  };

  const handleSubmitQuiz = () => {
    const timeTaken = 600 - timeRemaining;
    const correctCount = selectedAnswers.reduce(
      (acc: number, answer, idx) => acc + (answer === topic.questions[idx].correctAnswer ? 1 : 0),
      0
    );
    const incorrectCount = topic.questions.length - correctCount;

    setLocation(
      `/results?topicId=${topicId}&score=${score}&total=${topic.questions.length}&correct=${correctCount}&incorrect=${incorrectCount}&time=${timeTaken}`
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <QuizHeader
        topicName={topic.title}
        timeRemaining={timeRemaining}
        currentScore={score}
        totalQuestions={topic.questions.length}
        onHome={() => setLocation("/")}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          <ProgressBar
            current={currentQuestionIndex + 1}
            total={topic.questions.length}
          />

          <QuestionCard
            questionNumber={currentQuestionIndex + 1}
            question={currentQuestion.question}
            options={currentQuestion.options}
            selectedAnswer={selectedAnswers[currentQuestionIndex]}
            correctAnswer={showFeedback ? currentQuestion.correctAnswer : undefined}
            showFeedback={showFeedback}
            onSelectAnswer={handleSelectAnswer}
          />

          <QuizNavigation
            currentQuestion={currentQuestionIndex + 1}
            totalQuestions={topic.questions.length}
            hasAnswer={selectedAnswers[currentQuestionIndex] !== null}
            showFeedback={showFeedback}
            onPrevious={handlePrevious}
            onNext={handleNext}
            onSubmit={handleSubmitQuiz}
          />
        </div>
      </div>
    </div>
  );
}
