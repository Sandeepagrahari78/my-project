import ProgressBar from '../ProgressBar';

export default function ProgressBarExample() {
  return (
    <div className="p-8 max-w-4xl">
      <ProgressBar current={7} total={12} />
    </div>
  );
}
