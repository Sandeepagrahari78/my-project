import { Progress } from "@/components/ui/progress";

interface ProgressBarProps {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = (current / total) * 100;

  return (
    <div className="space-y-2" data-testid="container-progress">
      <Progress value={percentage} className="h-2" data-testid="progress-bar" />
      <p className="text-center text-sm text-muted-foreground" data-testid="text-progress">
        Question {current} of {total}
      </p>
    </div>
  );
}
