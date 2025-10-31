import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trophy, CheckCircle, XCircle, Clock, RotateCcw, Home } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface ResultsCardProps {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  timeTaken: number;
  topicName: string;
  onRetake: () => void;
  onHome: () => void;
}

export default function ResultsCard({
  score,
  totalQuestions,
  correctAnswers,
  incorrectAnswers,
  timeTaken,
  topicName,
  onRetake,
  onHome,
}: ResultsCardProps) {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getPerformanceMessage = () => {
    if (percentage >= 90) return { text: "Outstanding!", emoji: "🎉", color: "text-green-600 dark:text-green-400" };
    if (percentage >= 75) return { text: "Great Job!", emoji: "🌟", color: "text-blue-600 dark:text-blue-400" };
    if (percentage >= 60) return { text: "Good Effort!", emoji: "👍", color: "text-primary" };
    return { text: "Keep Practicing!", emoji: "💪", color: "text-muted-foreground" };
  };

  const performance = getPerformanceMessage();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <div className="space-y-6">
      <Card className="p-8 text-center bg-gradient-to-br from-primary/5 to-transparent" data-testid="card-results">
        <div className="space-y-4">
          <Trophy className="h-16 w-16 mx-auto text-primary" data-testid="icon-trophy" />
          <h2 className={`text-3xl font-bold ${performance.color}`} data-testid="text-performance-message">
            {performance.text}
          </h2>
          <div className="text-6xl font-bold" data-testid="text-final-score">
            {score}<span className="text-4xl text-muted-foreground">/{totalQuestions}</span>
          </div>
          <div className="text-xl text-muted-foreground" data-testid="text-percentage">
            {percentage}% Correct
          </div>
          <Progress value={percentage} className="h-3 mt-4" data-testid="progress-final-score" />
        </div>
      </Card>

      <Card className="p-6" data-testid="card-stats">
        <h3 className="text-lg font-semibold mb-4">Quiz Statistics</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50" data-testid="stat-correct">
            <CheckCircle className="h-8 w-8 text-green-500" />
            <div>
              <div className="text-2xl font-bold">{correctAnswers}</div>
              <div className="text-sm text-muted-foreground">Correct</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50" data-testid="stat-incorrect">
            <XCircle className="h-8 w-8 text-red-500" />
            <div>
              <div className="text-2xl font-bold">{incorrectAnswers}</div>
              <div className="text-sm text-muted-foreground">Incorrect</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50" data-testid="stat-time">
            <Clock className="h-8 w-8 text-primary" />
            <div>
              <div className="text-2xl font-bold">{formatTime(timeTaken)}</div>
              <div className="text-sm text-muted-foreground">Time Taken</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50" data-testid="stat-accuracy">
            <Trophy className="h-8 w-8 text-primary" />
            <div>
              <div className="text-2xl font-bold">{percentage}%</div>
              <div className="text-sm text-muted-foreground">Accuracy</div>
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-6" data-testid="card-topic-performance">
        <h3 className="text-lg font-semibold mb-3">Topic Performance</h3>
        <div className="flex items-center justify-between mb-2">
          <span className="font-medium" data-testid="text-topic-name-result">{topicName}</span>
          <Badge variant="outline" data-testid="badge-topic-score">{score}/{totalQuestions}</Badge>
        </div>
        <Progress value={percentage} className="h-2" data-testid="progress-topic-performance" />
      </Card>

      <div className="flex gap-4 justify-center flex-wrap" data-testid="container-result-actions">
        <Button variant="outline" onClick={onHome} className="gap-2" data-testid="button-home-results">
          <Home className="h-4 w-4" />
          Home
        </Button>
        <Button onClick={onRetake} className="gap-2" data-testid="button-retake">
          <RotateCcw className="h-4 w-4" />
          Retake Quiz
        </Button>
      </div>
    </div>
  );
}
