import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { InlineMath } from 'react-katex';

interface QuestionCardProps {
  questionNumber: number;
  question: string;
  options: string[];
  selectedAnswer: number | null;
  correctAnswer?: number;
  showFeedback: boolean;
  onSelectAnswer: (index: number) => void;
}

export default function QuestionCard({
  questionNumber,
  question,
  options,
  selectedAnswer,
  correctAnswer,
  showFeedback,
  onSelectAnswer,
}: QuestionCardProps) {
  const renderText = (text: string) => {
    const parts = text.split(/(\$[^$]+\$)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('$') && part.endsWith('$')) {
        const math = part.slice(1, -1);
        return <InlineMath key={idx} math={math} />;
      }
      return <span key={idx}>{part}</span>;
    });
  };

  const getOptionState = (index: number) => {
    if (!showFeedback) {
      return selectedAnswer === index ? 'selected' : 'default';
    }
    
    if (index === correctAnswer) return 'correct';
    if (index === selectedAnswer && index !== correctAnswer) return 'incorrect';
    return 'default';
  };

  const getOptionStyles = (state: string) => {
    switch (state) {
      case 'selected':
        return 'border-primary bg-primary/5';
      case 'correct':
        return 'border-green-500 bg-green-50 dark:bg-green-950/30';
      case 'incorrect':
        return 'border-red-500 bg-red-50 dark:bg-red-950/30';
      default:
        return 'border-border hover-elevate';
    }
  };

  return (
    <Card className="p-6 sm:p-8" data-testid={`card-question-${questionNumber}`}>
      <div className="space-y-6">
        <div className="flex items-start gap-3">
          <Badge variant="outline" data-testid={`badge-question-number-${questionNumber}`}>
            Q{questionNumber}
          </Badge>
          <h2 className="text-2xl font-semibold leading-tight flex-1" data-testid={`text-question-${questionNumber}`}>
            {renderText(question)}
          </h2>
        </div>

        <div className="space-y-4 mt-8">
          {options.map((option, index) => {
            const state = getOptionState(index);
            const optionLabel = String.fromCharCode(65 + index);
            
            return (
              <button
                key={index}
                onClick={() => !showFeedback && onSelectAnswer(index)}
                disabled={showFeedback}
                className={`w-full text-left p-6 rounded-lg border-2 transition-all ${getOptionStyles(state)} ${!showFeedback ? 'cursor-pointer' : 'cursor-default'}`}
                data-testid={`button-option-${questionNumber}-${optionLabel}`}
              >
                <div className="flex items-start gap-4">
                  <Badge 
                    variant={state === 'selected' || state === 'correct' || state === 'incorrect' ? 'default' : 'outline'}
                    className={state === 'correct' ? 'bg-green-500' : state === 'incorrect' ? 'bg-red-500' : ''}
                    data-testid={`badge-option-label-${questionNumber}-${optionLabel}`}
                  >
                    {optionLabel}
                  </Badge>
                  <div className="text-lg font-medium flex-1" data-testid={`text-option-${questionNumber}-${optionLabel}`}>
                    {renderText(option)}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
