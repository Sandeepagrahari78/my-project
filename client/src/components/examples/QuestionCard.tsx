import QuestionCard from '../QuestionCard';
import { useState } from 'react';

export default function QuestionCardExample() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="p-8 max-w-4xl">
      <QuestionCard
        questionNumber={1}
        question="What is the derivative of $f(x) = x^2$ with respect to $x$?"
        options={[
          "$2x$",
          "$x$",
          "$x^2$",
          "$2$"
        ]}
        selectedAnswer={selected}
        showFeedback={false}
        onSelectAnswer={(index) => {
          setSelected(index);
          console.log('Selected answer:', index);
        }}
      />
    </div>
  );
}
