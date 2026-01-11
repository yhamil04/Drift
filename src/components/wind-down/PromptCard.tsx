import { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { useTheme } from '@/src/hooks';

interface PromptCardProps {
  title: string;
  subtitle: string;
  placeholder: string;
  onCapture: (text: string) => void;
  onSkip: () => void;
}

export function PromptCard({
  title,
  subtitle,
  placeholder,
  onCapture,
  onSkip,
}: PromptCardProps) {
  const [text, setText] = useState('');
  const { colors } = useTheme();

  const handleCapture = () => {
    if (text.trim()) {
      onCapture(text.trim());
      setText('');
    }
  };

  return (
    <View className="flex-1 justify-center px-6">
      <View className="mb-8">
        <Text className="text-3xl font-semibold text-primary mb-2">
          {title}
        </Text>
        <Text className="text-secondary text-lg">{subtitle}</Text>
      </View>

      <TextInput
        value={text}
        onChangeText={setText}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        multiline
        autoFocus
        className="bg-surface border border-border rounded-xl px-4 py-4 text-primary text-base min-h-[120px] mb-6"
        style={{ textAlignVertical: 'top' }}
      />

      <View className="flex-row gap-3">
        <Pressable
          onPress={onSkip}
          className="flex-1 items-center justify-center py-3.5 rounded-lg bg-surface border border-border active:opacity-70"
        >
          <Text className="text-secondary text-base font-medium">Skip</Text>
        </Pressable>
        <Pressable
          onPress={handleCapture}
          disabled={!text.trim()}
          className={`flex-1 items-center justify-center py-3.5 rounded-lg ${
            text.trim() ? 'bg-primary active:opacity-70' : 'bg-muted'
          }`}
        >
          <Text className="text-background text-base font-semibold">
            Capture
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
