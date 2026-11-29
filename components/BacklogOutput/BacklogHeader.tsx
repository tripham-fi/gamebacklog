import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTheme } from "../../store/theme-context";
import { Theme } from "../../constants/styles";
import {
  BACKLOG_STATUSES,
  BacklogStatus,
  STATUS_LABELS,
} from "../../constants/types";

type HeaderProp = {
  statusFilter: BacklogStatus;
  onChange: (status: BacklogStatus) => void;
};

export default function BacklogHeader({ statusFilter, onChange }: HeaderProp) {
  const { theme } = useTheme();
  const styles = makeStyles(theme);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>My Backlog</Text>
      <View style={styles.chips}>
        {BACKLOG_STATUSES.map((status) => {
          const selected = status === statusFilter;
          return (
            <Pressable
              key={status}
              onPress={() => onChange(status)}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              style={({ pressed }) => [
                styles.chip,
                selected && {
                  backgroundColor: theme.status[status],
                  borderColor: theme.status[status],
                },
                pressed && styles.pressed,
              ]}
            >
              <Text
                style={[styles.chipText, selected && styles.chipTextSelected]}
              >
                {STATUS_LABELS[status]}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const makeStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      marginBottom: 8,
    },
    label: {
      fontSize: 28,
      fontWeight: "bold",
      color: theme.colors.text,
      marginBottom: 16,
    },
    chips: {
      flexDirection: "row",
      gap: 6,
    },
    chip: {
      flex: 1,
      height: 40,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: 10,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
    },
    chipText: {
      color: theme.colors.textMuted,
      fontSize: 13,
    },
    chipTextSelected: {
      color: theme.colors.onPrimary,
      fontWeight: "bold",
    },
    pressed: {
      opacity: 0.75,
    },
  });
