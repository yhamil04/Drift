import { useState, useCallback } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  RefreshControl,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { usePointers, useTheme } from "@/src/hooks";
import {
  SwipeablePointerCard,
  EditPointerModal,
} from "@/src/components/pointer";
import type { Pointer } from "@/src/types";

export default function StreamScreen() {
  const { pointers, isLoading, capture, update, archive, remove, refresh } =
    usePointers();
  const { colors } = useTheme();
  const [text, setText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingPointer, setEditingPointer] = useState<Pointer | null>(null);

  const handleSubmit = useCallback(async () => {
    const trimmed = text.trim();
    if (!trimmed || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await capture(trimmed);
      setText("");
    } finally {
      setIsSubmitting(false);
    }
  }, [text, capture, isSubmitting]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView
        style={{ flex: 1, backgroundColor: colors.background }}
        edges={["top"]}
      >
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isLoading}
              onRefresh={refresh}
              tintColor={colors.muted}
            />
          }
        >
          {/* Input Section */}
          <View
            className="rounded-2xl mb-4"
            style={{ backgroundColor: colors.surface }}
          >
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder="What's on your mind?"
              placeholderTextColor={colors.muted}
              multiline
              className="px-4 py-4 text-base min-h-[100px]"
              style={{
                color: colors.primary,
                textAlignVertical: "top",
              }}
            />
          </View>

          {/* Action Row */}
          <View className="flex-row items-center justify-between mb-6">
            <Pressable
              onPress={handleSubmit}
              disabled={!text.trim() || isSubmitting}
              className="rounded-xl px-5 py-2.5"
              style={{
                backgroundColor: text.trim() ? colors.primary : colors.muted,
              }}
            >
              <Text
                className="text-base font-medium"
                style={{ color: colors.background }}
              >
                Add pointer
              </Text>
            </Pressable>
          </View>

          {/* Pointers List */}
          {pointers.length === 0 ? (
            <View className="items-center py-12">
              <Text className="text-base" style={{ color: colors.muted }}>
                Your mind is clear
              </Text>
            </View>
          ) : (
            <View className="gap-3">
              {pointers.map((pointer) => (
                <SwipeablePointerCard
                  key={pointer.id}
                  pointer={pointer}
                  onPress={() => setEditingPointer(pointer)}
                  onPrimaryAction={() => archive(pointer.id)}
                  onDeleteAction={() => remove(pointer.id)}
                  primaryActionLabel="Archive"
                  primaryActionIcon="archive-outline"
                  primaryActionColor={colors.accent}
                />
              ))}
            </View>
          )}
        </ScrollView>

        <EditPointerModal
          visible={editingPointer !== null}
          pointer={editingPointer}
          onClose={() => setEditingPointer(null)}
          onSave={(id, newText) => update(id, newText)}
          onDelete={(id) => remove(id)}
        />
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}
