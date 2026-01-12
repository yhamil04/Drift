import { useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { Pointer } from "@/src/types";
import { useTheme } from "@/src/hooks";

interface EditPointerModalProps {
  visible: boolean;
  pointer: Pointer | null;
  onClose: () => void;
  onSave: (id: string, text: string) => void;
  onDelete?: (id: string) => void;
}

export function EditPointerModal({
  visible,
  pointer,
  onClose,
  onSave,
  onDelete,
}: EditPointerModalProps) {
  const { colors } = useTheme();
  const [text, setText] = useState("");

  useEffect(() => {
    if (pointer) {
      setText(pointer.text);
    }
  }, [pointer]);

  const handleSave = () => {
    if (!pointer || !text.trim()) return;
    onSave(pointer.id, text.trim());
    onClose();
  };

  const handleDelete = () => {
    if (!pointer || !onDelete) return;
    onDelete(pointer.id);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1, backgroundColor: colors.background }}
      >
        <View className="flex-1 p-4">
          {/* Header */}
          <View className="flex-row items-center justify-between mb-6 pt-2">
            <Pressable onPress={onClose} className="p-2 -ml-2">
              <Text style={{ color: colors.accent }} className="text-base">
                Cancel
              </Text>
            </Pressable>
            <Text
              className="text-lg font-semibold"
              style={{ color: colors.primary }}
            >
              Edit Pointer
            </Text>
            <Pressable
              onPress={handleSave}
              disabled={!text.trim()}
              className="p-2 -mr-2"
            >
              <Text
                style={{
                  color: text.trim() ? colors.accent : colors.muted,
                }}
                className="text-base font-semibold"
              >
                Save
              </Text>
            </Pressable>
          </View>

          {/* Text Input */}
          <View
            className="rounded-2xl flex-1 mb-4"
            style={{ backgroundColor: colors.surface }}
          >
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder="What's on your mind?"
              placeholderTextColor={colors.muted}
              multiline
              autoFocus
              className="p-4 text-base flex-1"
              style={{
                color: colors.primary,
                textAlignVertical: "top",
              }}
            />
          </View>

          {/* Delete Button */}
          {onDelete && (
            <Pressable
              onPress={handleDelete}
              className="flex-row items-center justify-center py-4 rounded-2xl mb-4"
              style={{ backgroundColor: colors.surface }}
            >
              <Ionicons
                name="trash-outline"
                size={20}
                color={colors.danger}
                style={{ marginRight: 8 }}
              />
              <Text style={{ color: colors.danger }} className="text-base">
                Delete Pointer
              </Text>
            </Pressable>
          )}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
