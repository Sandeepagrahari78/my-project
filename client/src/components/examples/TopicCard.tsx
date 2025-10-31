import TopicCard from '../TopicCard';
import { Calculator } from 'lucide-react';

export default function TopicCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <TopicCard
        icon={<Calculator className="h-8 w-8" />}
        title="Calculus"
        description="Test your knowledge of derivatives, integrals, limits, and applications of calculus."
        questionCount={12}
        onStart={() => console.log('Starting Calculus quiz')}
      />
    </div>
  );
}
