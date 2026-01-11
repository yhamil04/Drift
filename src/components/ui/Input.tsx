import { TextInput, View, Text } from 'react-native';
import { forwardRef } from 'react';
import { useTheme } from '@/src/hooks';

interface InputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  multiline?: boolean;
  autoFocus?: boolean;
  maxLength?: number;
  onSubmitEditing?: () => void;
  className?: string;
  inputClassName?: string;
  label?: string;
}

export const Input = forwardRef<TextInput, InputProps>(
  (
    {
      value,
      onChangeText,
      placeholder,
      multiline = false,
      autoFocus = false,
      maxLength,
      onSubmitEditing,
      className = '',
      inputClassName = '',
      label,
    },
    ref
  ) => {
    const { colors } = useTheme();

    return (
      <View className={className}>
        {label && (
          <Text className="text-secondary text-sm mb-1.5">{label}</Text>
        )}
        <TextInput
          ref={ref}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.muted}
          multiline={multiline}
          autoFocus={autoFocus}
          maxLength={maxLength}
          onSubmitEditing={onSubmitEditing}
          returnKeyType={multiline ? 'default' : 'done'}
          blurOnSubmit={!multiline}
          className={`bg-surface border border-border rounded-lg px-4 py-3 text-primary text-base ${
            multiline ? 'min-h-[100px] text-top' : ''
          } ${inputClassName}`}
          style={{
            textAlignVertical: multiline ? 'top' : 'center',
          }}
        />
      </View>
    );
  }
);
