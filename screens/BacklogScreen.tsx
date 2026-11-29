import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { useTheme } from "../store/theme-context";
import { Theme } from "../constants/styles";
import { games } from "../db/schema";
import BacklogList from "../components/BacklogOutput/BacklogList";
import { useLiveQuery } from "drizzle-orm/expo-sqlite";
import { desc, eq } from "drizzle-orm";
import { db } from "../db/client";
import { useState } from "react";
import { BacklogStatus } from "../constants/types";

export default function BacklogScreen() {
  const { theme } = useTheme();
  const styles = makeStyles(theme);
  const [status, setStatus] = useState<BacklogStatus>("not_own"); 
  const { data, error, updatedAt } = useLiveQuery(
    db
      .select()
      .from(games)
      .where(eq(games.status, status))
      .orderBy(desc(games.addedAt)),
    [status],
  );

  const loading = updatedAt === undefined && !error;

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color={theme.colors.accent500} />
      </View>
    );
  }
  return (
    <View style={styles.container}>
      {error ? (
        <View style={styles.center}>
          <Text style={styles.message}>Could not load your backlog</Text>
        </View>
      ) : data.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.message}>No games in your backlog yet</Text>
        </View>
      ) : (
        <BacklogList backlogs={data} />
      )}
    </View>
  );
}

const makeStyles = (theme: Theme) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: 24,
      paddingTop: 24,
      paddingBottom: 0,
      backgroundColor: theme.colors.primary700,
    },
    center: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    message: {
      color: theme.colors.textMuted,
      fontSize: 14,
      textAlign: "center",
    },
  });
};
