import {
  BACKLOG_STATUSES,
  BacklogStatus,
  STATUS_LABELS,
} from "../../constants/types";
import { useTheme } from "../../store/theme-context";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Theme } from "../../constants/styles";

type Props = {
  value: BacklogStatus;
  onChange: (s: BacklogStatus) => void;
};

export default function StatusSelector({ value, onChange }: Props) {
  const { theme } = useTheme();
  const styles = makeStyles(theme);
  return (
    <View style={styles.row}>
      {BACKLOG_STATUSES.map((s) => {
        const selected = s === value;
        return (
          <Pressable
            key={s}
            onPress={() => onChange(s)}
            style={[
              styles.container,
              selected && {
                backgroundColor: theme.status[s],
                borderColor: theme.status[s],
              },
            ]}
          >
            <Text style={[styles.text, selected && styles.textSelected]}>
              {STATUS_LABELS[s]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const makeStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: "row",
      gap: 6,
    },
    container: {
      flex: 1,
      height: 40,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: 10,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
    },
    text: {
      color: theme.colors.textMuted,
      fontSize: 13,
    },
    textSelected: {
      color: theme.colors.onPrimary,
      fontWeight: "bold",
    },
    pressed: {
      opacity: 0.75,
    },
  });
