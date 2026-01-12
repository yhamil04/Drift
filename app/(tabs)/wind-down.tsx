import { useState, useCallback, useEffect } from 'react';
import { View, Text, TextInput, Pressable, SafeAreaView } from 'react-native';
import { usePointers, useTheme } from '@/src/hooks';
import { getTodaysPointers } from '@/src/lib/db';
import { WIND_DOWN_PROMPTS, WIND_DOWN_COMPLETION_MESSAGES } from '@/src/constants';
import { ProgressDots } from '@/src/components/ui';
import { Ionicons } from '@expo/vector-icons';
import type { Pointer } from '@/src/types';

type WindDownStep =
  | { type: 'prompt'; index: number }
  | { type: 'complete' };

export default function WindDownScreen() {
  const { colors } = useTheme();
  const { capture } = usePointers();
  const [step, setStep] = useState<WindDownStep>({ type: 'prompt', index: 0 });
  const [text, setText] = useState('');
  const [capturedCount, setCapturedCount] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentPrompt =
    step.type === 'prompt' ? WIND_DOWN_PROMPTS[step.index] : null;

  const handleCapture = useCallback(async () => {
    const trimmed = text.trim();
    if (!trimmed || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await capture(trimmed);
      setText('');
      setCapturedCount((c) => c + 1);
      advanceStep();
    } finally {
      setIsSubmitting(false);
    }
  }, [text, capture, isSubmitting]);

  const advanceStep = useCallback(() => {
    if (step.type === 'prompt') {
      if (step.index < WIND_DOWN_PROMPTS.length - 1) {
        setStep({ type: 'prompt', index: step.index + 1 });
      } else {
        setStep({ type: 'complete' });
      }
    }
  }, [step]);

  const handleSkip = useCallback(() => {
    setText('');
    advanceStep();
  }, [advanceStep]);

  const handleContinue = useCallback(() => {
    if (text.trim()) {
      handleCapture();
    } else {
      advanceStep();
    }
  }, [text, handleCapture, advanceStep]);

  const handleReset = useCallback(() => {
    setStep({ type: 'prompt', index: 0 });
    setText('');
    setCapturedCount(0);
  }, []);

  if (step.type === 'complete') {
    const message =
      WIND_DOWN_COMPLETION_MESSAGES[
        Math.floor(Math.random() * WIND_DOWN_COMPLETION_MESSAGES.length)
      ];

    return (
      <SafeAreaView
        className="flex-1"
        style={{ backgroundColor: colors.background }}
      >
        <View className="flex-1 justify-center items-center px-6">
          <View
            className="w-20 h-20 rounded-full items-center justify-center mb-6"
            style={{ backgroundColor: colors.surface }}
          >
            <Ionicons name="checkmark" size={40} color={colors.accent} />
          </View>
          <Text
            className="text-2xl font-semibold mb-3 text-center"
            style={{ color: colors.primary }}
          >
            {message}
          </Text>
          {capturedCount > 0 && (
            <Text
              className="text-base text-center mb-8"
              style={{ color: colors.secondary }}
            >
              You captured {capturedCount} pointer
              {capturedCount !== 1 ? 's' : ''} tonight
            </Text>
          )}
          <Pressable
            onPress={handleReset}
            className="px-8 py-4 rounded-xl"
            style={{ backgroundColor: colors.primary }}
          >
            <Text
              className="text-lg font-semibold"
              style={{ color: colors.background }}
            >
              Start Again
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
    >
      {/* Progress Dots */}
      <View className="py-4">
        <ProgressDots current={step.index} total={WIND_DOWN_PROMPTS.length} />
      </View>

      {/* Content */}
      <View className="flex-1 px-6 pt-8">
        {/* Prompt */}
        <Text
          className="text-2xl font-semibold text-center mb-8"
          style={{ color: colors.primary }}
        >
          {currentPrompt?.title}
        </Text>

        {/* Input */}
        <View
          className="rounded-2xl mb-6"
          style={{ backgroundColor: colors.surface }}
        >
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Type here..."
            placeholderTextColor={colors.muted}
            multiline
            className="px-4 py-4 text-base min-h-[140px]"
            style={{
              color: colors.primary,
              textAlignVertical: 'top',
            }}
          />
        </View>

        {/* Buttons */}
        <View className="flex-row gap-3">
          <Pressable
            onPress={handleSkip}
            className="flex-1 py-4 rounded-xl items-center"
            style={{ backgroundColor: colors.surface }}
          >
            <Text
              className="text-base font-medium"
              style={{ color: colors.primary }}
            >
              Skip
            </Text>
          </Pressable>
          <Pressable
            onPress={handleContinue}
            className="flex-1 flex-row py-4 rounded-xl items-center justify-center"
            style={{ backgroundColor: colors.primary }}
          >
            <Text
              className="text-base font-medium mr-1"
              style={{ color: colors.background }}
            >
              Continue
            </Text>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={colors.background}
            />
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
