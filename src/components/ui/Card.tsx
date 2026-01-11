import { Pressable, View } from 'react-native';
import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  onPress?: () => void;
  variant?: 'default' | 'elevated';
  className?: string;
}

export function Card({
  children,
  onPress,
  variant = 'default',
  className = '',
}: CardProps) {
  const baseStyles = 'rounded-xl p-4';

  const variantStyles = {
    default: 'bg-surface border border-border',
    elevated: 'bg-surface-elevated shadow-sm',
  };

  const content = (
    <View className={`${baseStyles} ${variantStyles[variant]} ${className}`}>
      {children}
    </View>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} className="active:opacity-80">
        {content}
      </Pressable>
    );
  }

  return content;
}
