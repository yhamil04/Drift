import { useState, useCallback } from 'react';
import { View, TextInput, Text } from 'react-native';
import { Stack } from 'expo-router';
import { useArchivedPointers, useTheme } from '@/src/hooks';
import { PointerStream } from '@/src/components/pointer';
import { Ionicons } from '@expo/vector-icons';

export default function ArchiveScreen() {
  const { pointers, isLoading, search, remove, refresh } = useArchivedPointers();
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
    <View className="flex-1 bg-background">
      <Stack.Screen
        options={{
          title: 'Archive',
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.primary,
        }}
      />

      <View className="p-4 border-b border-border">
        <View className="flex-row items-center bg-surface border border-border rounded-lg px-3 py-2">
          <Ionicons name="search" size={18} color={colors.muted} />
          <TextInput
            value={query}
            onChangeText={handleSearch}
            placeholder="Search archived pointers..."
            placeholderTextColor={colors.muted}
            className="flex-1 ml-2 text-primary text-base"
          />
        </View>
      </View>

      <PointerStream
        pointers={displayPointers}
        onRefresh={refresh}
        isRefreshing={isLoading}
        emptyMessage={
          query
            ? 'No archived pointers match your search'
            : 'Nothing in the archive yet'
        }
      />
    </View>
  );
}
