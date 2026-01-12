import { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, Pressable, SafeAreaView } from 'react-native';
import { useTheme } from '@/src/hooks';
import {
  getStalePointers,
  keepPointer,
  archivePointer,
  getPointerStats,
} from '@/src/lib/db';
import { usePointerStore } from '@/src/stores';
import { ReviewPointerCard } from '@/src/components/weekly-review';
import { Ionicons } from '@expo/vector-icons';
import type { Pointer } from '@/src/types';

export default function ReviewScreen() {
  const { colors } = useTheme();
  const { loadPointers } = usePointerStore();
  const [pointers, setPointers] = useState<Pointer[]>([]);
  const [keptIds, setKeptIds] = useState<Set<string>>(new Set());
  const [weeklyCount, setWeeklyCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    loadReviewData();
  }, []);

  const loadReviewData = async () => {
    setIsLoading(true);
    const stale = await getStalePointers(7);
    const twoDaysAgo = new Date();
    twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
    const filtered = stale.filter((p) => new Date(p.createdAt) < twoDaysAgo);
    setPointers(filtered);

    const stats = await getPointerStats();
    setWeeklyCount(stats.capturedToday + stats.totalActive + stats.totalKept);

    setIsLoading(false);
  };

  const toggleKept = useCallback((id: string) => {
    setKeptIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const handleComplete = useCallback(async () => {
    for (const pointer of pointers) {
      if (keptIds.has(pointer.id)) {
        await keepPointer(pointer.id);
      } else {
        await archivePointer(pointer.id);
      }
    }
    await loadPointers();
    setIsComplete(true);
  }, [pointers, keptIds, loadPointers]);

  const handleReset = useCallback(() => {
    setIsComplete(false);
    setKeptIds(new Set());
    loadReviewData();
  }, []);

  // Empty state or completed state
  if (pointers.length === 0 || isComplete) {
    return (
      <SafeAreaView
        className="flex-1"
        style={{ backgroundColor: colors.background }}
      >
        <View className="flex-1 justify-center items-center px-6">
          <Text
            className="text-3xl font-semibold mb-3 text-center"
            style={{ color: colors.primary }}
          >
            All caught up!
          </Text>
          <Text
            className="text-base text-center mb-2"
            style={{ color: colors.secondary }}
          >
            No pointers need review this week
          </Text>
          <Text
            className="text-base text-center"
            style={{ color: colors.muted }}
          >
            You captured {weeklyCount} pointers this week
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
    >
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text
          className="text-3xl font-semibold mb-2"
          style={{ color: colors.primary }}
        >
          Review
        </Text>
        <Text className="text-base mb-6" style={{ color: colors.secondary }}>
          Tap to keep, leave unselected to archive
        </Text>

        {/* Pointers */}
        <View className="gap-3">
          {pointers.map((pointer) => (
            <ReviewPointerCard
              key={pointer.id}
              pointer={pointer}
              isKept={keptIds.has(pointer.id)}
              onToggleKept={() => toggleKept(pointer.id)}
            />
          ))}
        </View>
      </ScrollView>

      {/* Bottom Action */}
      <View
        className="absolute bottom-0 left-0 right-0 px-4 pb-8 pt-4"
        style={{ backgroundColor: colors.background }}
      >
        <View className="flex-row justify-between mb-4">
          <Text style={{ color: colors.secondary }}>
            Keeping {keptIds.size} of {pointers.length}
          </Text>
          <Text style={{ color: colors.muted }}>
            {pointers.length - keptIds.size} will be archived
          </Text>
        </View>
        <Pressable
          onPress={handleComplete}
          className="py-4 rounded-xl items-center"
          style={{ backgroundColor: colors.primary }}
        >
          <Text
            className="text-base font-semibold"
            style={{ color: colors.background }}
          >
            Complete Review
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
