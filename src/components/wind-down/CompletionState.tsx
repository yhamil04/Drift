import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/src/hooks';
import { WIND_DOWN_COMPLETION_MESSAGES } from '@/src/constants';

interface CompletionStateProps {
  capturedCount: number;
  onDone: () => void;
}

export function CompletionState({ capturedCount, onDone }: CompletionStateProps) {
  const { colors } = useTheme();
  const message =
    WIND_DOWN_COMPLETION_MESSAGES[
      Math.floor(Math.random() * WIND_DOWN_COMPLETION_MESSAGES.length)
    ];

  return (
    <View className="flex-1 justify-center items-center px-6">
      <View className="items-center mb-12">
        <View className="w-20 h-20 rounded-full bg-accent/10 items-center justify-center mb-6">
          <Ionicons name="checkmark" size={40} color={colors.accent} />
        </View>
        <Text className="text-2xl font-semibold text-primary mb-3 text-center">
          {message}
        </Text>
        {capturedCount > 0 && (
          <Text className="text-secondary text-base text-center">
            You captured {capturedCount} pointer
            {capturedCount !== 1 ? 's' : ''} tonight
          </Text>
        )}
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
