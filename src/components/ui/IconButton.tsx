import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/src/hooks';

interface IconButtonProps {
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'primary' | 'danger';
  disabled?: boolean;
  className?: string;
}

export function IconButton({
  icon,
  onPress,
  size = 'md',
  variant = 'default',
  disabled = false,
  className = '',
}: IconButtonProps) {
  const { colors } = useTheme();

  const sizeConfig = {
    sm: { icon: 18, padding: 'p-1.5' },
    md: { icon: 22, padding: 'p-2' },
    lg: { icon: 26, padding: 'p-2.5' },
  };

  const variantColors = {
    default: colors.secondary,
    primary: colors.accent,
    danger: colors.danger,
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={`rounded-full ${sizeConfig[size].padding} active:opacity-60 ${
        disabled ? 'opacity-40' : ''
      } ${className}`}
    >
      <Ionicons
        name={icon}
        size={sizeConfig[size].icon}
        color={variantColors[variant]}
      />
    </Pressable>
  );
}
