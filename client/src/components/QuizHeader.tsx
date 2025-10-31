import { Clock, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface QuizHeaderProps {
  topicName: string;
  timeRemaining: number;
  currentScore: number;
  totalQuestions: number;
  onHome: () => void;
}

export default function QuizHeader({ topicName, timeRemaining, currentScore, totalQuestions, onHome }: QuizHeaderProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const isTimeWarning = timeRemaining < 60 && timeRemaining > 0;

  return (
    <header className="sticky top-0 z-50 bg-background border-b shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <Button 
              size="icon" 
              variant="ghost"
              onClick={onHome}
              data-testid="button-home"
            >
              <Home className="h-5 w-5" />
            </Button>
            <h1 className="text-lg sm:text-xl font-bold" data-testid="text-topic-name">{topicName}</h1>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2" data-testid="container-timer">
              <Clock className={`h-5 w-5 ${isTimeWarning ? 'text-destructive animate-pulse' : 'text-muted-foreground'}`} />
              <span className={`text-xl font-bold tabular-nums ${isTimeWarning ? 'text-destructive' : ''}`} data-testid="text-time-remaining">
                {formatTime(timeRemaining)}
              </span>
            </div>

            <Badge variant="outline" className="text-base px-4 py-1.5" data-testid="badge-score">
              Score: <span className="font-bold ml-1" data-testid="text-current-score">{currentScore}/{totalQuestions}</span>
            </Badge>
          </div>
        </div>
      </div>
    </header>
  );
}
