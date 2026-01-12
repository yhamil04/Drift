import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/src/hooks';

interface SegmentOption<T extends string> {
  value: T;
  label: string;
  icon?: keyof typeof Ionicons.glyphMap;
}

interface SegmentedControlProps<T extends string> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) {
  const { colors, isDark } = useTheme();

  return (
    <View
      className="flex-row rounded-xl overflow-hidden"
      style={{ backgroundColor: colors.surface }}
    >
      {options.map((option, index) => {
        const isSelected = option.value === value;
        const isFirst = index === 0;
        const isLast = index === options.length - 1;

        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            className={`flex-1 flex-row items-center justify-center gap-2 py-3 px-4 ${
              isSelected ? 'bg-primary' : ''
            } ${isFirst ? 'rounded-l-xl' : ''} ${isLast ? 'rounded-r-xl' : ''}`}
            style={
              isSelected
                ? { backgroundColor: isDark ? '#FFFFFF' : '#1C1C1E' }
                : undefined
            }
          >
            {option.icon && (
              <Ionicons
                name={option.icon}
                size={18}
                color={isSelected ? (isDark ? '#000000' : '#FFFFFF') : colors.secondary}
              />
            )}
            <Text
              className="text-sm font-medium"
              style={{
                color: isSelected
                  ? isDark
                    ? '#000000'
                    : '#FFFFFF'
                  : colors.secondary,
              }}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
