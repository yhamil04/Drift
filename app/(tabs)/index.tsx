import { View } from 'react-native';
import { usePointers } from '@/src/hooks';
import { PointerStream, PointerInput } from '@/src/components/pointer';

export default function StreamScreen() {
  const { pointers, isLoading, capture, archive, refresh } = usePointers();

  return (
    <View className="flex-1 bg-background">
      <PointerStream
        pointers={pointers}
        onArchive={archive}
        onRefresh={refresh}
        isRefreshing={isLoading}
        showStatus
        emptyMessage="Your mind is clear. Capture something when you're ready."
        ListHeaderComponent={
          <View className="mb-4">
            <PointerInput onSubmit={capture} size="compact" />
          </View>
        }
      />
    </View>
  );
}
