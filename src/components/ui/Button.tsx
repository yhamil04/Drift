import { Pressable, Text, ActivityIndicator } from 'react-native';
import { forwardRef } from 'react';

interface ButtonProps {
  onPress: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

export const Button = forwardRef<any, ButtonProps>(
  (
    {
      onPress,
      children,
      variant = 'primary',
      size = 'md',
      disabled = false,
      loading = false,
      className = '',
    },
    ref
  ) => {
    const baseStyles = 'items-center justify-center rounded-lg';

    const variantStyles = {
      primary: 'bg-primary',
      secondary: 'bg-surface border border-border',
      ghost: 'bg-transparent',
      danger: 'bg-danger',
    };

    const sizeStyles = {
      sm: 'px-3 py-1.5',
      md: 'px-4 py-2.5',
      lg: 'px-6 py-3.5',
    };

    const textVariantStyles = {
      primary: 'text-background',
      secondary: 'text-primary',
      ghost: 'text-primary',
      danger: 'text-white',
    };

    const textSizeStyles = {
      sm: 'text-sm',
      md: 'text-base',
      lg: 'text-lg',
    };

    const isDisabled = disabled || loading;

    return (
      <Pressable
        ref={ref}
        onPress={onPress}
        disabled={isDisabled}
        className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${
          isDisabled ? 'opacity-50' : ''
        } ${className}`}
      >
        {loading ? (
          <ActivityIndicator
            size="small"
            color={variant === 'primary' || variant === 'danger' ? '#FFFFFF' : '#1A1A1A'}
          />
        ) : typeof children === 'string' ? (
          <Text
            className={`font-semibold ${textVariantStyles[variant]} ${textSizeStyles[size]}`}
          >
            {children}
          </Text>
        ) : (
          children
        )}
      </Pressable>
    );
  }
);
