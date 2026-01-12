import { useState, useCallback } from 'react';
import { View, Text, TextInput, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import { useArchivedPointers, useTheme } from '@/src/hooks';
import { SwipeablePointerCard } from '@/src/components/pointer';

export default function ArchiveScreen() {
  const { pointers, isLoading, search, restore, remove, refresh } = useArchivedPointers();
  const { colors } = useTheme();
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState<typeof pointers | null>(
    null
  );

  const handleSearch = useCallback(
    async (text: string) => {
      setQuery(text);
      if (text.trim()) {
        const results = await search(text);
        setSearchResults(results);
      } else {
        setSearchResults(null);
      }
    },
    [search]
  );

  const displayPointers = searchResults ?? pointers;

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
        >
          {/* Header */}
          <Text
            className="text-3xl font-semibold mb-6"
            style={{ color: colors.primary }}
          >
            Archive
          </Text>

          {/* Search Bar */}
          <View
            className="flex-row items-center rounded-xl px-4 py-3 mb-6"
            style={{ backgroundColor: colors.surface }}
          >
            <Ionicons name="search" size={20} color={colors.muted} />
            <TextInput
              value={query}
              onChangeText={handleSearch}
              placeholder="Search archived pointers..."
              placeholderTextColor={colors.muted}
              className="flex-1 ml-3 text-base"
              style={{ color: colors.primary }}
            />
          </View>

          {/* Content */}
          {displayPointers.length === 0 ? (
            <View className="items-center py-12">
              <Text className="text-base" style={{ color: colors.muted }}>
                {query ? 'No results found' : 'No archived pointers yet'}
              </Text>
            </View>
          ) : (
            <View className="gap-3">
              {displayPointers.map((pointer) => (
                <SwipeablePointerCard
                  key={pointer.id}
                  pointer={pointer}
                  onPrimaryAction={() => restore(pointer.id)}
                  onDeleteAction={() => remove(pointer.id)}
                  primaryActionLabel="Restore"
                  primaryActionIcon="arrow-undo-outline"
                  primaryActionColor={colors.accent}
                />
              ))}
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}
