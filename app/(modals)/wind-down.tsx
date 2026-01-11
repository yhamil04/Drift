import { useState, useEffect, useCallback } from 'react';
import { View, Pressable, SafeAreaView } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { usePointers, useTheme } from '@/src/hooks';
import { getTodaysPointers } from '@/src/lib/db';
import { WIND_DOWN_PROMPTS } from '@/src/constants';
import {
  PromptCard,
  TodayPointersList,
  CompletionState,
  ProgressIndicator,
} from '@/src/components/wind-down';
import type { Pointer } from '@/src/types';

type WindDownStep =
  | { type: 'prompt'; index: number }
  | { type: 'review' }
  | { type: 'complete' };

export default function WindDownScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { capture } = usePointers();
  const [step, setStep] = useState<WindDownStep>({ type: 'prompt', index: 0 });
  const [capturedCount, setCapturedCount] = useState(0);
  const [todaysPointers, setTodaysPointers] = useState<Pointer[]>([]);

  useEffect(() => {
    getTodaysPointers().then(setTodaysPointers);
  }, []);

  const totalSteps = WIND_DOWN_PROMPTS.length + 2; // prompts + review + complete
  const currentStepIndex =
    step.type === 'prompt'
      ? step.index
      : step.type === 'review'
      ? WIND_DOWN_PROMPTS.length
      : WIND_DOWN_PROMPTS.length + 1;

  const handleCapture = useCallback(
    async (text: string) => {
      await capture(text);
      setCapturedCount((c) => c + 1);

      if (step.type === 'prompt') {
        if (step.index < WIND_DOWN_PROMPTS.length - 1) {
          setStep({ type: 'prompt', index: step.index + 1 });
        } else {
          setStep({ type: 'review' });
          getTodaysPointers().then(setTodaysPointers);
        }
      }
    },
    [capture, step]
  );

  const handleSkip = useCallback(() => {
    if (step.type === 'prompt') {
      if (step.index < WIND_DOWN_PROMPTS.length - 1) {
        setStep({ type: 'prompt', index: step.index + 1 });
      } else {
        setStep({ type: 'review' });
        getTodaysPointers().then(setTodaysPointers);
      }
    }
  }, [step]);

  const handleContinueFromReview = useCallback(() => {
    setStep({ type: 'complete' });
  }, []);

  const handleDone = useCallback(() => {
    router.back();
  }, [router]);

  const handleClose = useCallback(() => {
    router.back();
  }, [router]);

  return (
    <SafeAreaView className="flex-1 bg-background">
      <Stack.Screen
        options={{
          headerShown: false,
          presentation: 'modal',
        }}
      />

      <View className="flex-row items-center justify-between px-4 py-2">
        <Pressable
          onPress={handleClose}
          hitSlop={12}
          className="p-2 active:opacity-60"
        >
          <Ionicons name="close" size={24} color={colors.secondary} />
        </Pressable>
        <View className="flex-1 mx-4">
          <ProgressIndicator
            currentStep={currentStepIndex}
            totalSteps={totalSteps}
          />
        </View>
        <View className="w-10" />
      </View>

      {step.type === 'prompt' && (
        <PromptCard
          title={WIND_DOWN_PROMPTS[step.index].title}
          subtitle={WIND_DOWN_PROMPTS[step.index].subtitle}
          placeholder={WIND_DOWN_PROMPTS[step.index].placeholder}
          onCapture={handleCapture}
          onSkip={handleSkip}
        />
      )}

      {step.type === 'review' && (
        <View className="flex-1">
          <TodayPointersList
            pointers={todaysPointers}
            onContinue={handleContinueFromReview}
          />
          <View className="px-6 pb-8">
            <Pressable
              onPress={handleContinueFromReview}
              className="bg-primary py-4 rounded-xl items-center active:opacity-70"
            >
              <Ionicons name="checkmark" size={24} color={colors.background} />
            </Pressable>
          </View>
        </View>
      )}

      {step.type === 'complete' && (
        <CompletionState capturedCount={capturedCount} onDone={handleDone} />
      )}
    </SafeAreaView>
  );
}
