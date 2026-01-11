import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatDistanceToNow } from 'date-fns';
import type { Pointer } from '@/src/types';
import { useTheme } from '@/src/hooks';

interface ReviewPointerCardProps {
  pointer: Pointer;
  isKept: boolean;
  onToggleKept: () => void;
}

export function ReviewPointerCard({
  pointer,
  isKept,
  onToggleKept,
}: ReviewPointerCardProps) {
  const { colors } = useTheme();

  const timeAgo = formatDistanceToNow(new Date(pointer.createdAt), {
    addSuffix: true,
  });

  return (
    <Pressable
      onPress={onToggleKept}
      className={`rounded-xl p-4 border-2 active:opacity-80 ${
        isKept ? 'bg-accent/10 border-accent' : 'bg-surface border-border'
      }`}
    >
      <View className="flex-row items-start justify-between gap-3">
        <View className="flex-1">
          <Text className="text-primary text-base leading-relaxed mb-2">
            {pointer.text}
          </Text>
          <Text className="text-muted text-sm">{timeAgo}</Text>
        </View>
        <View
          className={`w-8 h-8 rounded-full items-center justify-center ${
            isKept ? 'bg-accent' : 'bg-border'
          }`}
        >
          {isKept && (
            <Ionicons name="checkmark" size={18} color="#FFFFFF" />
          )}
        </View>
      </View>
    </Pressable>
  );
}
