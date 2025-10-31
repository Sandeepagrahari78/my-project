import { Calculator, Grid3x3, TrendingUp, Dices, Binary } from "lucide-react";
import TopicCard from "@/components/TopicCard";
import { quizTopics } from "@/data/questions";
import { useLocation } from "wouter";

export default function Home() {
  const [, setLocation] = useLocation();

  const iconMap: Record<string, React.ReactNode> = {
    calculator: <Calculator className="h-8 w-8" />,
    grid: <Grid3x3 className="h-8 w-8" />,
    'trending-up': <TrendingUp className="h-8 w-8" />,
    dice: <Dices className="h-8 w-8" />,
    computer: <Binary className="h-8 w-8" />,
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-br from-primary/10 via-background to-background border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4" data-testid="text-main-title">
            Engineering Mathematics Quiz
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-main-subtitle">
            Test your knowledge across various topics of engineering mathematics. Choose a topic below to begin your quiz journey.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="container-topics">
          {quizTopics.map((topic) => (
            <TopicCard
              key={topic.id}
              icon={iconMap[topic.icon]}
              title={topic.title}
              description={topic.description}
              questionCount={topic.questions.length}
              onStart={() => setLocation(`/quiz/${topic.id}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
