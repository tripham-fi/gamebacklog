import { Theme } from "../../constants/styles";
import {
  Alert,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useTheme } from "../../store/theme-context";
import { GameBacklog } from "../../db/schema";
import { useCurrency } from "../../store/currency-context";
import Button from "../UI/Button";
import { StackNavigation, STATUS_LABELS } from "../../constants/types";
import { removeGame } from "../../db/games";
import Toast from "react-native-toast-message";
import { useNavigation } from "@react-navigation/native";

interface BacklogItemProp extends GameBacklog {}

export default function BacklogItem({
  title,
  thumb,
  status,
  normalPrice,
  gameID,
}: BacklogItemProp) {
  const navigation = useNavigation<StackNavigation>();
  const { format } = useCurrency();
  const { theme } = useTheme();
  const styles = makeStyles(theme);

  async function handleRemoveGameFromBacklog() {
    try {
      await removeGame(gameID);

      Toast.show({
        type: "info",
        text1: "Game removed from your backlog",
      });
    } catch (e) {
      Toast.show({
        type: "error",
        text1: "Could not remove the game",
      });
    }
  }

  function pressHandler() {
    navigation.navigate("GameDetail", {
      gameID: gameID,
    });
  }

  function confirmRemove() {
    Alert.alert("Remove game", `Remove "${title}" from your backlog?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove",
        style: "destructive",
        onPress: handleRemoveGameFromBacklog,
      },
    ]);
  }
  return (
    <View style={styles.card}>
      <Pressable
        onPress={pressHandler}
        style={({ pressed }) => [styles.container, pressed && styles.pressed]}
        android_ripple={{ color: "#ccc" }}
      >
        <View style={styles.info}>
          {thumb ? (
            <Image source={{ uri: thumb }} style={styles.thumb} />
          ) : (
            <View
              style={[styles.thumb, { backgroundColor: theme.colors.divider }]}
            />
          )}
          <View style={styles.summary}>
            <View
              style={[styles.badge, { backgroundColor: theme.status[status] }]}
            >
              <Text style={styles.badgeText}>{STATUS_LABELS[status]}</Text>
            </View>
            <Text style={styles.title} numberOfLines={2}>
              {title}
            </Text>
            <View style={styles.priceColumn}>
              <Text style={normalPrice != null ? styles.price : styles.noPrice}>
                {normalPrice != null ? format(normalPrice) : "No price"}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <Button onPress={confirmRemove}>Remove from backlog</Button>
        </View>
      </Pressable>
    </View>
  );
}

const makeStyles = (theme: Theme) => {
  return StyleSheet.create({
    card: {
      marginVertical: 8,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
      overflow: Platform.OS === "android" ? "hidden" : "visible",
      elevation: 4,
      shadowColor: "#000",
      shadowRadius: 4,
      shadowOffset: { width: 1, height: 1 },
      shadowOpacity: 0.4,
    },
    container: {
      flexDirection: "column",
    },
    info: {
      flexDirection: "row",
      alignItems: "flex-start",
      padding: 12,
      gap: 12,
    },
    summary: {
      flex: 1,
      gap: 6,
    },
    thumb: {
      width: 120,
      height: 50,
      borderRadius: 6,
    },
    badge: {
      alignSelf: "flex-start",
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 6,
    },
    badgeText: {
      color: theme.colors.onPrimary,
      fontSize: 13,
      fontWeight: "bold",
    },
    title: {
      color: theme.colors.text,
      fontSize: 16,
      fontWeight: "bold",
    },
    priceColumn: {
      flexDirection: "column",
      alignItems: "flex-start",
      gap: 2,
    },
    price: {
      color: theme.colors.text,
      fontSize: 16,
      fontWeight: "bold",
    },
    noPrice: { color: theme.colors.textMuted, fontSize: 13 },
    buttonContainer: {
      paddingHorizontal: 12,
      paddingBottom: 12,
    },
    pressed: {
      opacity: 0.75,
    },
  });
};
