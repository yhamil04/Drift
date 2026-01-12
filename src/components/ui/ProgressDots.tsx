import { View } from 'react-native';
import { useTheme } from '@/src/hooks';

interface ProgressDotsProps {
  current: number;
  total: number;
}

export function ProgressDots({ current, total }: ProgressDotsProps) {
  const { colors } = useTheme();

  return (
    <View className="flex-row items-center justify-center gap-2">
      {Array.from({ length: total }).map((_, index) => (
        <View
          key={index}
          className={`rounded-full ${index === current ? 'w-6 h-2' : 'w-2 h-2'}`}
          style={{
            backgroundColor:
              index === current ? colors.primary : colors.border,
          }}
        />
      ))}
    </View>
  );
}
