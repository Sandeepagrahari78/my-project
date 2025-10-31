import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";

interface QuizNavigationProps {
  currentQuestion: number;
  totalQuestions: number;
  hasAnswer: boolean;
  showFeedback: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onSubmit: () => void;
}

export default function QuizNavigation({
  currentQuestion,
  totalQuestions,
  hasAnswer,
  showFeedback,
  onPrevious,
  onNext,
  onSubmit,
}: QuizNavigationProps) {
  const isFirstQuestion = currentQuestion === 1;
  const isLastQuestion = currentQuestion === totalQuestions;

  return (
    <div className="flex items-center justify-between gap-4 flex-wrap" data-testid="container-navigation">
      <Button
        variant="outline"
        onClick={onPrevious}
        disabled={isFirstQuestion}
        data-testid="button-previous"
      >
        <ChevronLeft className="mr-2 h-4 w-4" />
        Previous
      </Button>

      {!isLastQuestion ? (
        <Button
          onClick={onNext}
          disabled={!hasAnswer || !showFeedback}
          data-testid="button-next"
        >
          Next Question
          <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      ) : (
        <Button
          onClick={onSubmit}
          disabled={!hasAnswer || !showFeedback}
          data-testid="button-submit-quiz"
        >
          <CheckCircle className="mr-2 h-4 w-4" />
          Submit Quiz
        </Button>
      )}
    </div>
  );
}
