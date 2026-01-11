import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/src/hooks';

interface SummaryStatsProps {
  total: number;
  kept: number;
  archived: number;
  onDone: () => void;
}

export function SummaryStats({ total, kept, archived, onDone }: SummaryStatsProps) {
  const { colors } = useTheme();

  return (
    <View className="flex-1 justify-center items-center px-6">
      <View className="items-center mb-12">
        <View className="w-20 h-20 rounded-full bg-accent/10 items-center justify-center mb-6">
          <Ionicons name="analytics" size={40} color={colors.accent} />
        </View>
        <Text className="text-2xl font-semibold text-primary mb-6 text-center">
          Weekly Review Complete
        </Text>

        <View className="flex-row gap-8">
          <View className="items-center">
            <Text className="text-3xl font-bold text-primary">{total}</Text>
            <Text className="text-secondary text-sm">Reviewed</Text>
          </View>
          <View className="items-center">
            <Text className="text-3xl font-bold text-accent">{kept}</Text>
            <Text className="text-secondary text-sm">Kept</Text>
          </View>
          <View className="items-center">
            <Text className="text-3xl font-bold text-muted">{archived}</Text>
            <Text className="text-secondary text-sm">Archived</Text>
          </View>
        </View>
      </View>

      <Pressable
        onPress={onDone}
        className="bg-primary px-8 py-4 rounded-xl active:opacity-70"
      >
        <Text className="text-background text-lg font-semibold">Done</Text>
      </Pressable>
    </View>
  );
}
