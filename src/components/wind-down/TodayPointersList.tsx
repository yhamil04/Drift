import { View, Text, ScrollView } from 'react-native';
import type { Pointer } from '@/src/types';
import { PointerCard } from '@/src/components/pointer';

interface TodayPointersListProps {
  pointers: Pointer[];
  onContinue: () => void;
}

export function TodayPointersList({
  pointers,
  onContinue,
}: TodayPointersListProps) {
  return (
    <View className="flex-1 px-6">
      <View className="mb-6 pt-4">
        <Text className="text-2xl font-semibold text-primary mb-2">
          Today's Captures
        </Text>
        <Text className="text-secondary text-base">
          {pointers.length} pointer{pointers.length !== 1 ? 's' : ''} captured today
        </Text>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ gap: 12, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {pointers.length === 0 ? (
          <View className="items-center py-12">
            <Text className="text-muted text-base">
              No pointers captured today
            </Text>
          </View>
        ) : (
          pointers.map((pointer) => (
            <PointerCard key={pointer.id} pointer={pointer} />
          ))
        )}
      </ScrollView>
    </View>
  );
}
