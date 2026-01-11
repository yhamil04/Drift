import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatDistanceToNow } from 'date-fns';
import type { Pointer } from '@/src/types';
import { useTheme } from '@/src/hooks';

interface PointerCardProps {
  pointer: Pointer;
  onPress?: () => void;
  onArchive?: () => void;
  showStatus?: boolean;
}

export function PointerCard({
  pointer,
  onPress,
  onArchive,
  showStatus = false,
}: PointerCardProps) {
  const { colors } = useTheme();

  const timeAgo = formatDistanceToNow(new Date(pointer.createdAt), {
    addSuffix: true,
  });

  return (
    <Pressable
      onPress={onPress}
      className="bg-surface border border-border rounded-xl p-4 active:opacity-80"
    >
      <View className="flex-row items-start justify-between gap-3">
        <View className="flex-1">
          <Text className="text-primary text-base leading-relaxed">
            {pointer.text}
          </Text>
          <View className="flex-row items-center gap-2 mt-2">
            <Text className="text-muted text-sm">{timeAgo}</Text>
            {showStatus && pointer.status === 'kept' && (
              <View className="flex-row items-center gap-1 bg-accent/10 px-2 py-0.5 rounded-full">
                <Ionicons name="bookmark" size={12} color={colors.accent} />
                <Text className="text-accent text-xs">Kept</Text>
              </View>
            )}
          </View>
        </View>
        {onArchive && (
          <Pressable
            onPress={onArchive}
            hitSlop={12}
            className="p-1 active:opacity-60"
          >
            <Ionicons name="close" size={20} color={colors.muted} />
          </Pressable>
        )}
      </View>
    </Pressable>
  );
}
