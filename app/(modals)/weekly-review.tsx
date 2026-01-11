import { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, Pressable, SafeAreaView } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/src/hooks';
import { getStalePointers, keepPointer, archivePointer } from '@/src/lib/db';
import { usePointerStore } from '@/src/stores';
import { ReviewPointerCard, SummaryStats } from '@/src/components/weekly-review';
import type { Pointer } from '@/src/types';

export default function WeeklyReviewScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { loadPointers } = usePointerStore();
  const [pointers, setPointers] = useState<Pointer[]>([]);
  const [keptIds, setKeptIds] = useState<Set<string>>(new Set());
  const [isComplete, setIsComplete] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStalePointers();
  }, []);

  const loadStalePointers = async () => {
    setIsLoading(true);
    const stale = await getStalePointers(7);
    const twosDaysAgo = new Date();
    twosDaysAgo.setDate(twosDaysAgo.getDate() - 2);
    const filtered = stale.filter(
      (p) => new Date(p.createdAt) < twosDaysAgo
    );
    setPointers(filtered);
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

  const handleClose = useCallback(() => {
    router.back();
  }, [router]);

  const handleDone = useCallback(() => {
    router.back();
  }, [router]);

  if (isComplete) {
    return (
      <SafeAreaView className="flex-1 bg-background">
        <Stack.Screen
          options={{
            headerShown: false,
            presentation: 'modal',
          }}
        />
        <SummaryStats
          total={pointers.length}
          kept={keptIds.size}
          archived={pointers.length - keptIds.size}
          onDone={handleDone}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background">
      <Stack.Screen
        options={{
          headerShown: false,
          presentation: 'modal',
        }}
      />

      <View className="flex-row items-center justify-between px-4 py-4 border-b border-border">
        <Pressable
          onPress={handleClose}
          hitSlop={12}
          className="p-2 active:opacity-60"
        >
          <Ionicons name="close" size={24} color={colors.secondary} />
        </Pressable>
        <Text className="text-lg font-semibold text-primary">Weekly Review</Text>
        <View className="w-10" />
      </View>

      {isLoading ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-muted">Loading...</Text>
        </View>
      ) : pointers.length === 0 ? (
        <View className="flex-1 items-center justify-center px-6">
          <View className="w-20 h-20 rounded-full bg-accent/10 items-center justify-center mb-6">
            <Ionicons name="checkmark-done" size={40} color={colors.accent} />
          </View>
          <Text className="text-xl font-semibold text-primary mb-2 text-center">
            All caught up!
          </Text>
          <Text className="text-secondary text-base text-center mb-8">
            No pointers need review this week
          </Text>
          <Pressable
            onPress={handleDone}
            className="bg-primary px-6 py-3 rounded-xl active:opacity-70"
          >
            <Text className="text-background text-base font-semibold">Done</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <View className="px-4 py-4">
            <Text className="text-secondary text-base">
              Tap to keep, leave unselected to archive
            </Text>
          </View>

          <ScrollView
            className="flex-1"
            contentContainerStyle={{ padding: 16, gap: 12 }}
            showsVerticalScrollIndicator={false}
          >
            {pointers.map((pointer) => (
              <ReviewPointerCard
                key={pointer.id}
                pointer={pointer}
                isKept={keptIds.has(pointer.id)}
                onToggleKept={() => toggleKept(pointer.id)}
              />
            ))}
          </ScrollView>

          <View className="px-4 pb-8 pt-4 border-t border-border">
            <View className="flex-row justify-between mb-4">
              <Text className="text-secondary">
                Keeping {keptIds.size} of {pointers.length}
              </Text>
              <Text className="text-muted">
                {pointers.length - keptIds.size} will be archived
              </Text>
            </View>
            <Pressable
              onPress={handleComplete}
              className="bg-primary py-4 rounded-xl items-center active:opacity-70"
            >
              <Text className="text-background text-base font-semibold">
                Complete Review
              </Text>
            </Pressable>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}
