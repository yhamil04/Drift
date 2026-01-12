import { View, Text, Pressable } from 'react-native';
import { formatDistanceToNow } from 'date-fns';
import type { Pointer } from '@/src/types';
import { useTheme } from '@/src/hooks';

interface PointerCardProps {
  pointer: Pointer;
  onPress?: () => void;
  onArchive?: () => void;
}

export function PointerCard({
  pointer,
  onPress,
  onArchive,
}: PointerCardProps) {
  const { colors } = useTheme();

  const timeAgo = formatDistanceToNow(new Date(pointer.createdAt), {
    addSuffix: true,
  });

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onArchive}
      className="rounded-2xl p-4 active:opacity-80"
      style={{ backgroundColor: colors.surface }}
    >
      <Text
        className="text-base leading-relaxed mb-2"
        style={{ color: colors.primary }}
      >
        {pointer.text}
      </Text>
      <Text className="text-sm" style={{ color: colors.muted }}>
        {timeAgo}
      </Text>
    </Pressable>
  );
}
