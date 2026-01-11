import { View, Text, ScrollView, Switch, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSettings, useTheme } from '@/src/hooks';
import { DAY_NAMES } from '@/src/constants';
import type { ThemeMode, DayOfWeek } from '@/src/types';

function SettingsSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View className="mb-6">
      <Text className="text-secondary text-sm font-medium mb-2 px-1">
        {title}
      </Text>
      <View className="bg-surface rounded-xl overflow-hidden">{children}</View>
    </View>
  );
}

function SettingsRow({
  label,
  value,
  onPress,
  showArrow = false,
  rightElement,
}: {
  label: string;
  value?: string;
  onPress?: () => void;
  showArrow?: boolean;
  rightElement?: React.ReactNode;
}) {
  const { colors } = useTheme();

  const content = (
    <View className="flex-row items-center justify-between px-4 py-3.5 border-b border-border">
      <Text className="text-primary text-base">{label}</Text>
      <View className="flex-row items-center gap-2">
        {value && <Text className="text-secondary text-base">{value}</Text>}
        {rightElement}
        {showArrow && (
          <Ionicons name="chevron-forward" size={18} color={colors.muted} />
        )}
      </View>
    </View>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} className="active:opacity-70">
        {content}
      </Pressable>
    );
  }

  return content;
}

function ToggleRow({
  label,
  value,
  onValueChange,
}: {
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}) {
  const { colors } = useTheme();

  return (
    <View className="flex-row items-center justify-between px-4 py-3 border-b border-border">
      <Text className="text-primary text-base">{label}</Text>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: colors.border, true: colors.accent }}
        thumbColor="#FFFFFF"
      />
    </View>
  );
}

export default function SettingsScreen() {
  const router = useRouter();
  const { settings, setTheme, setWindDownEnabled, setWeeklyReviewEnabled } =
    useSettings();
  const { colors } = useTheme();

  const themeLabels: Record<ThemeMode, string> = {
    light: 'Light',
    dark: 'Dark',
    system: 'System',
  };

  const cycleTheme = () => {
    const themes: ThemeMode[] = ['system', 'light', 'dark'];
    const currentIndex = themes.indexOf(settings.theme);
    const nextTheme = themes[(currentIndex + 1) % themes.length];
    setTheme(nextTheme);
  };

  return (
    <ScrollView className="flex-1 bg-background">
      <View className="p-4">
        <SettingsSection title="APPEARANCE">
          <SettingsRow
            label="Theme"
            value={themeLabels[settings.theme]}
            onPress={cycleTheme}
            showArrow
          />
        </SettingsSection>

        <SettingsSection title="WIND DOWN">
          <ToggleRow
            label="Enabled"
            value={settings.windDown.enabled}
            onValueChange={setWindDownEnabled}
          />
          <SettingsRow
            label="Time"
            value={settings.windDown.time}
            onPress={() => {}}
            showArrow
          />
          <ToggleRow
            label="Notifications"
            value={settings.windDown.notificationEnabled}
            onValueChange={(v) => {}}
          />
        </SettingsSection>

        <SettingsSection title="WEEKLY REVIEW">
          <ToggleRow
            label="Enabled"
            value={settings.weeklyReview.enabled}
            onValueChange={setWeeklyReviewEnabled}
          />
          <SettingsRow
            label="Day"
            value={DAY_NAMES[settings.weeklyReview.dayOfWeek]}
            onPress={() => {}}
            showArrow
          />
          <SettingsRow
            label="Time"
            value={settings.weeklyReview.time}
            onPress={() => {}}
            showArrow
          />
        </SettingsSection>

        <SettingsSection title="ARCHIVE">
          <SettingsRow
            label="Auto-delete after"
            value={`${settings.archive.retentionDays} days`}
            onPress={() => {}}
            showArrow
          />
          <Pressable
            onPress={() => router.push('/archive')}
            className="active:opacity-70"
          >
            <View className="flex-row items-center justify-between px-4 py-3.5">
              <Text className="text-primary text-base">View Archive</Text>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={colors.muted}
              />
            </View>
          </Pressable>
        </SettingsSection>

        <View className="items-center py-8">
          <Text className="text-muted text-sm">Drift v1.0.0</Text>
        </View>
      </View>
    </ScrollView>
  );
}
