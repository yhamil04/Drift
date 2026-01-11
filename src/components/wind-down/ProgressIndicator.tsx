import { View } from 'react-native';

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export function ProgressIndicator({
  currentStep,
  totalSteps,
}: ProgressIndicatorProps) {
  return (
    <View className="flex-row gap-2 px-6 py-4">
      {Array.from({ length: totalSteps }).map((_, index) => (
        <View
          key={index}
          className={`flex-1 h-1 rounded-full ${
            index <= currentStep ? 'bg-accent' : 'bg-border'
          }`}
        />
      ))}
    </View>
  );
}
