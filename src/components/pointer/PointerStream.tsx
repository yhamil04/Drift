import { FlatList, View, Text, RefreshControl } from 'react-native';
import { PointerCard } from './PointerCard';
import type { Pointer } from '@/src/types';
import { useTheme } from '@/src/hooks';

interface PointerStreamProps {
  pointers: Pointer[];
  onPointerPress?: (pointer: Pointer) => void;
  onArchive?: (id: string) => void;
  onRefresh?: () => void;
  isRefreshing?: boolean;
  showStatus?: boolean;
  emptyMessage?: string;
  ListHeaderComponent?: React.ReactElement;
}

export function PointerStream({
  pointers,
  onPointerPress,
  onArchive,
  onRefresh,
  isRefreshing = false,
  showStatus = false,
  emptyMessage = 'No pointers yet',
  ListHeaderComponent,
}: PointerStreamProps) {
  const { colors, isDark } = useTheme();

  const renderItem = ({ item }: { item: Pointer }) => (
    <PointerCard
      pointer={item}
      onPress={onPointerPress ? () => onPointerPress(item) : undefined}
      onArchive={onArchive ? () => onArchive(item.id) : undefined}
      showStatus={showStatus}
    />
  );

  const renderEmpty = () => (
    <View className="flex-1 items-center justify-center py-16">
      <Text className="text-muted text-base text-center">{emptyMessage}</Text>
    </View>
  );

  return (
    <FlatList
      data={pointers}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      ListEmptyComponent={renderEmpty}
      ListHeaderComponent={ListHeaderComponent}
      contentContainerStyle={{
        padding: 16,
        gap: 12,
        flexGrow: 1,
      }}
      showsVerticalScrollIndicator={false}
      refreshControl={
        onRefresh ? (
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor={colors.muted}
          />
        ) : undefined
      }
    />
  );
}
