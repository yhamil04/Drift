import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/src/hooks';

interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function Checkbox({ label, checked, onChange }: CheckboxProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={() => onChange(!checked)}
      className="flex-row items-center rounded-xl px-4 py-3.5"
      style={{ backgroundColor: colors.surface }}
    >
      <View
        className="w-6 h-6 rounded-md items-center justify-center mr-3"
        style={{
          backgroundColor: checked ? colors.accent : 'transparent',
          borderWidth: checked ? 0 : 2,
          borderColor: colors.border,
        }}
      >
        {checked && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
      </View>
      <Text className="text-base flex-1" style={{ color: colors.primary }}>
        {label}
      </Text>
    </Pressable>
  );
}
