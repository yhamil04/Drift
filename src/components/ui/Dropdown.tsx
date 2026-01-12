import { useState } from 'react';
import { View, Text, Pressable, Modal, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/src/hooks';

interface DropdownProps {
  label?: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  helperText?: string;
}

export function Dropdown({
  label,
  value,
  options,
  onChange,
  helperText,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { colors } = useTheme();

  return (
    <View>
      {label && (
        <View className="flex-row items-center gap-2 mb-2">
          <Ionicons name="calendar-outline" size={18} color={colors.primary} />
          <Text className="text-base font-medium" style={{ color: colors.primary }}>
            {label}
          </Text>
        </View>
      )}

      <Pressable
        onPress={() => setIsOpen(true)}
        className="flex-row items-center justify-between rounded-xl px-4 py-3.5"
        style={{ backgroundColor: colors.surface }}
      >
        <Text className="text-base" style={{ color: colors.primary }}>
          {value}
        </Text>
        <Ionicons name="chevron-down" size={20} color={colors.muted} />
      </Pressable>

      {helperText && (
        <Text className="text-sm mt-1.5 ml-1" style={{ color: colors.muted }}>
          {helperText}
        </Text>
      )}

      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
      >
        <Pressable
          className="flex-1 justify-center items-center bg-black/40"
          onPress={() => setIsOpen(false)}
        >
          <View
            className="w-[280px] rounded-2xl overflow-hidden"
            style={{ backgroundColor: colors.background }}
          >
            <ScrollView className="max-h-[300px]">
              {options.map((option, index) => (
                <Pressable
                  key={option}
                  onPress={() => {
                    onChange(option);
                    setIsOpen(false);
                  }}
                  className={`px-4 py-3.5 ${
                    index < options.length - 1 ? 'border-b' : ''
                  }`}
                  style={{
                    borderColor: colors.border,
                    backgroundColor:
                      option === value ? colors.surface : 'transparent',
                  }}
                >
                  <Text
                    className="text-base"
                    style={{
                      color: option === value ? colors.accent : colors.primary,
                    }}
                  >
                    {option}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}
