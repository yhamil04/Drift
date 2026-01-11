import { useState, useRef, useCallback } from 'react';
import { View, TextInput, Keyboard } from 'react-native';
import { Button } from '@/src/components/ui';
import { useTheme } from '@/src/hooks';

interface PointerInputProps {
  onSubmit: (text: string) => void | Promise<unknown>;
  placeholder?: string;
  autoFocus?: boolean;
  size?: 'compact' | 'full';
  onFocus?: () => void;
  onBlur?: () => void;
}

export function PointerInput({
  onSubmit,
  placeholder = "What's on your mind?",
  autoFocus = false,
  size = 'compact',
  onFocus,
  onBlur,
}: PointerInputProps) {
  const [text, setText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRef = useRef<TextInput>(null);
  const { colors } = useTheme();

  const handleSubmit = useCallback(async () => {
    const trimmed = text.trim();
    if (!trimmed || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await onSubmit(trimmed);
      setText('');
      if (size === 'compact') {
        Keyboard.dismiss();
      }
    } finally {
      setIsSubmitting(false);
    }
  }, [text, onSubmit, isSubmitting, size]);

  const isCompact = size === 'compact';

  return (
    <View className={isCompact ? 'flex-row items-center gap-2' : 'gap-3'}>
      <TextInput
        ref={inputRef}
        value={text}
        onChangeText={setText}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        multiline={!isCompact}
        autoFocus={autoFocus}
        onFocus={onFocus}
        onBlur={onBlur}
        onSubmitEditing={isCompact ? handleSubmit : undefined}
        returnKeyType={isCompact ? 'done' : 'default'}
        blurOnSubmit={isCompact}
        className={`bg-surface border border-border rounded-xl px-4 text-primary text-base ${
          isCompact ? 'flex-1 py-3' : 'min-h-[120px] py-4'
        }`}
        style={{
          textAlignVertical: isCompact ? 'center' : 'top',
        }}
      />
      {!isCompact && (
        <Button
          onPress={handleSubmit}
          disabled={!text.trim()}
          loading={isSubmitting}
          className="self-end"
        >
          Capture
        </Button>
      )}
    </View>
  );
}
