import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

interface TopicCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  questionCount: number;
  onStart: () => void;
}

export default function TopicCard({ icon, title, description, questionCount, onStart }: TopicCardProps) {
  return (
    <Card className="p-6 hover-elevate cursor-pointer group" data-testid={`card-topic-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-3 mb-4">
          <div className="text-primary" data-testid={`icon-topic-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            {icon}
          </div>
          <h3 className="text-xl font-bold" data-testid={`text-topic-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>{title}</h3>
        </div>
        
        <p className="text-sm text-muted-foreground mb-4 flex-1" data-testid={`text-topic-description-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {description}
        </p>
        
        <div className="flex items-center justify-between gap-4">
          <Badge variant="secondary" data-testid={`badge-question-count-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            {questionCount} Questions
          </Badge>
          
          <Button 
            onClick={(e) => {
              e.stopPropagation();
              onStart();
            }}
            className="group-hover:translate-x-1 transition-transform"
            data-testid={`button-start-${title.toLowerCase().replace(/\s+/g, '-')}`}
          >
            Start Quiz
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
