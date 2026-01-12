import { useState } from 'react';
import { View, Text, ScrollView, TextInput, SafeAreaView } from 'react-native';
import { useSettings, useTheme } from '@/src/hooks';
import { SegmentedControl, Dropdown, Checkbox } from '@/src/components/ui';
import { DAY_NAMES } from '@/src/constants';
import type { ThemeMode, DayOfWeek } from '@/src/types';

const RETENTION_OPTIONS = [
  { label: '7 days', value: 7 },
  { label: '14 days', value: 14 },
  { label: '30 days', value: 30 },
  { label: '60 days', value: 60 },
  { label: '90 days', value: 90 },
];

const DAY_OPTIONS: { label: string; value: DayOfWeek }[] = [
  { label: 'Sunday', value: 0 },
  { label: 'Monday', value: 1 },
  { label: 'Tuesday', value: 2 },
  { label: 'Wednesday', value: 3 },
  { label: 'Thursday', value: 4 },
  { label: 'Friday', value: 5 },
  { label: 'Saturday', value: 6 },
];

export default function SettingsScreen() {
  const { colors } = useTheme();
  const {
    settings,
    setTheme,
    setWindDownTime,
    setWindDownNotification,
    setWeeklyReviewDay,
    setArchiveRetention,
  } = useSettings();

  const themeOptions = [
    { value: 'light' as ThemeMode, label: 'Light', icon: 'sunny-outline' as const },
    { value: 'dark' as ThemeMode, label: 'Dark', icon: 'moon-outline' as const },
    { value: 'system' as ThemeMode, label: 'System', icon: 'desktop-outline' as const },
  ];

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.background }}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text
          className="text-3xl font-semibold mb-6"
          style={{ color: colors.primary }}
        >
          Settings
        </Text>

        {/* Theme Section */}
        <View className="mb-6">
          <Text
            className="text-sm font-medium mb-3 px-1"
            style={{ color: colors.secondary }}
          >
            Theme
          </Text>
          <SegmentedControl
            options={themeOptions}
            value={settings.theme}
            onChange={setTheme}
          />
        </View>

        {/* Wind Down Section */}
        <View className="mb-6">
          <Text
            className="text-sm font-medium mb-3 px-1"
            style={{ color: colors.secondary }}
          >
            Wind Down
          </Text>
          <View
            className="rounded-xl p-4 mb-3"
            style={{ backgroundColor: colors.surface }}
          >
            <Text
              className="text-sm mb-2"
              style={{ color: colors.secondary }}
            >
              Time
            </Text>
            <TextInput
              value={settings.windDown.time}
              onChangeText={setWindDownTime}
              placeholder="21:00"
              placeholderTextColor={colors.muted}
              className="text-base py-2"
              style={{ color: colors.primary }}
            />
            <Text
              className="text-xs mt-1"
              style={{ color: colors.muted }}
            >
              When to prompt for evening reflection
            </Text>
          </View>
          <Checkbox
            label="Enable wind down reminders"
            checked={settings.windDown.notificationEnabled}
            onChange={setWindDownNotification}
          />
        </View>

        {/* Weekly Review Section */}
        <View className="mb-6">
          <Text
            className="text-sm font-medium mb-3 px-1"
            style={{ color: colors.secondary }}
          >
            Weekly Review
          </Text>
          <Dropdown
            label="Review Day"
            value={DAY_NAMES[settings.weeklyReview.dayOfWeek]}
            options={DAY_OPTIONS.map((d) => d.label)}
            onChange={(label) => {
              const option = DAY_OPTIONS.find((d) => d.label === label);
              if (option) setWeeklyReviewDay(option.value);
            }}
            helperText="When to review and archive untouched pointers"
          />
        </View>

        {/* Archive Section */}
        <View className="mb-6">
          <Text
            className="text-sm font-medium mb-3 px-1"
            style={{ color: colors.secondary }}
          >
            Archive
          </Text>
          <Dropdown
            label="Retention Period"
            value={`${settings.archive.retentionDays} days`}
            options={RETENTION_OPTIONS.map((r) => r.label)}
            onChange={(label) => {
              const option = RETENTION_OPTIONS.find((r) => r.label === label);
              if (option) setArchiveRetention(option.value);
            }}
            helperText="How long to keep archived pointers before deletion"
          />
        </View>

        {/* Version */}
        <View className="items-center py-8">
          <Text className="text-sm" style={{ color: colors.muted }}>
            Drift v1.0.0
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
