import { useRef } from "react";
import { View, Text, Pressable, Animated } from "react-native";
import { Swipeable } from "react-native-gesture-handler";
import { Ionicons } from "@expo/vector-icons";
import { formatDistanceToNow } from "date-fns";
import type { Pointer } from "@/src/types";
import { useTheme } from "@/src/hooks";

interface SwipeablePointerCardProps {
  pointer: Pointer;
  onPress?: () => void;
  onPrimaryAction?: () => void;
  onDeleteAction?: () => void;
  primaryActionLabel?: string;
  primaryActionIcon?: keyof typeof Ionicons.glyphMap;
  primaryActionColor?: string;
}

export function SwipeablePointerCard({
  pointer,
  onPress,
  onPrimaryAction,
  onDeleteAction,
  primaryActionLabel = "Archive",
  primaryActionIcon = "archive-outline",
  primaryActionColor,
}: SwipeablePointerCardProps) {
  const { colors } = useTheme();
  const swipeableRef = useRef<Swipeable>(null);

  const timeAgo = formatDistanceToNow(new Date(pointer.createdAt), {
    addSuffix: true,
  });

  const handlePrimaryAction = () => {
    swipeableRef.current?.close();
    onPrimaryAction?.();
  };

  const handleDeleteAction = () => {
    swipeableRef.current?.close();
    onDeleteAction?.();
  };

  const renderRightActions = (
    _progress: Animated.AnimatedInterpolation<number>,
    dragX: Animated.AnimatedInterpolation<number>
  ) => {
    if (!onPrimaryAction && !onDeleteAction) return null;

    const primaryScale = dragX.interpolate({
      inputRange: [-80, 0],
      outputRange: [1, 0.5],
      extrapolate: "clamp",
    });

    const deleteScale = dragX.interpolate({
      inputRange: [-160, -80],
      outputRange: [1, 0.5],
      extrapolate: "clamp",
    });

    const deleteOpacity = dragX.interpolate({
      inputRange: [-120, -60],
      outputRange: [1, 0],
      extrapolate: "clamp",
    });

    return (
      <View style={{ flexDirection: "row" }}>
        {onDeleteAction && (
          <Pressable
            onPress={handleDeleteAction}
            className="justify-center items-center px-5"
            style={{ backgroundColor: colors.danger }}
          >
            <Animated.View
              style={{
                transform: [{ scale: deleteScale }],
                opacity: deleteOpacity,
              }}
              className="items-center"
            >
              <Ionicons name="trash-outline" size={22} color="#FFFFFF" />
              <Text className="text-xs mt-1 font-medium text-white">
                Delete
              </Text>
            </Animated.View>
          </Pressable>
        )}
        {onPrimaryAction && (
          <Pressable
            onPress={handlePrimaryAction}
            className="justify-center items-center px-5 rounded-r-2xl"
            style={{ backgroundColor: primaryActionColor || colors.accent }}
          >
            <Animated.View
              style={{ transform: [{ scale: primaryScale }] }}
              className="items-center"
            >
              <Ionicons name={primaryActionIcon} size={22} color="#FFFFFF" />
              <Text className="text-xs mt-1 font-medium text-white">
                {primaryActionLabel}
              </Text>
            </Animated.View>
          </Pressable>
        )}
      </View>
    );
  };

  return (
    <Swipeable
      ref={swipeableRef}
      renderRightActions={renderRightActions}
      overshootRight={false}
      friction={2}
      rightThreshold={40}
    >
      <Pressable
        onPress={onPress}
        className="rounded-2xl p-4 active:opacity-80"
        style={{ backgroundColor: colors.surface }}
      >
        <Text
          className="text-base leading-relaxed mb-2"
          style={{ color: colors.primary }}
        >
          {pointer.text}
        </Text>
        <Text className="text-sm" style={{ color: colors.muted }}>
          {timeAgo}
        </Text>
      </Pressable>
    </Swipeable>
  );
}
