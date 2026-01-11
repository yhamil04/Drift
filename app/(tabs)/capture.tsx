import { useState, useCallback } from 'react';
import { View, Text, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { usePointers } from '@/src/hooks';
import { PointerInput } from '@/src/components/pointer';

export default function CaptureScreen() {
  const router = useRouter();
  const { capture } = usePointers();
  const [captured, setCaptured] = useState(false);

  const handleSubmit = useCallback(
    async (text: string) => {
      await capture(text);
      setCaptured(true);
      setTimeout(() => {
        setCaptured(false);
      }, 1500);
    },
    [capture]
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-background"
    >
      <View className="flex-1 p-4 justify-center">
        <View className="mb-8">
          <Text className="text-3xl font-semibold text-primary mb-2">
            Capture
          </Text>
          <Text className="text-secondary text-base">
            Get it out of your head
          </Text>
        </View>

        <PointerInput
          onSubmit={handleSubmit}
          placeholder="What's on your mind?"
          autoFocus
          size="full"
        />

        {captured && (
          <View className="mt-4 items-center">
            <Text className="text-accent text-base">Captured!</Text>
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}
