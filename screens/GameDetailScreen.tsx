import { NativeStackScreenProps } from "@react-navigation/native-stack";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { GameDetail, RootStackParamList } from "../constants/types";
import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import IconButton from "../components/UI/IconButton";
import { Theme } from "../constants/styles";
import { useTheme } from "../store/theme-context";
import { useLiveQuery } from "drizzle-orm/expo-sqlite";
import { db } from "../db/client";
import { games } from "../db/schema";
import { eq } from "drizzle-orm";
import { getGameById, getStoreNames } from "../api/game";
import GameCover from "../components/Detail/GameCover";
import {
  addGame,
  removeGame,
  updateLastPrice,
  updateStatus,
} from "../db/games";
import Toast from "react-native-toast-message";
import { useCurrency } from "../store/currency-context";
import StatusSelector from "../components/UI/StatusSelector";
import Button from "../components/UI/Button";
import StorePriceList from "../components/Detail/StorePriceList";
import CheapestPriceCard from "../components/Detail/CheapestPriceCard";
import TargetPriceInput from "../components/Detail/TargetPriceInput";

type props = NativeStackScreenProps<RootStackParamList, "GameDetail">;
export default function GameDetailScreen({ route, navigation }: props) {
  const { gameID } = route.params;
  const { theme } = useTheme();
  const { format } = useCurrency();
  const styles = makeStyles(theme);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [gameDetail, setGameDetail] = useState<GameDetail>();
  const [stores, setStores] = useState<Record<string, string>>({});

  const { data, updatedAt } = useLiveQuery(
    db.select().from(games).where(eq(games.gameID, gameID)),
    [gameID],
  );
  const savedReady = updatedAt !== undefined;
  const saved = data[0];
  const deals = [...(gameDetail?.deals ?? [])].sort(
    (a, b) => Number(a.price) - Number(b.price),
  );
  const cheapestDeal = deals[0];
  const cheapest = cheapestDeal ? Number(cheapestDeal.price) : null;
  const currentPrice = cheapest ?? saved?.lastPrice ?? null;

  const confirmRemove = useCallback(() => {
    Alert.alert("Remove game", `Remove "${saved?.title}" from your backlog?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove",
        style: "destructive",
        onPress: async () => {
          try {
            await removeGame(gameID);
            Toast.show({
              type: "info",
              text1: "Game removed from your backlog",
            });
            navigation.goBack();
          } catch {
            Toast.show({ type: "error", text1: "Could not remove the game" });
          }
        },
      },
    ]);
  }, [gameID, navigation, saved?.title]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const [detail, storeNames] = await Promise.all([
          getGameById(gameID),
          getStoreNames(),
        ]);
        if (!cancelled) {
          setGameDetail(detail);
          setStores(storeNames);
        }
      } catch (e) {
        if (!cancelled) setError("Could not load game details");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [gameID]);

  useEffect(() => {
    if (saved && cheapest !== null && saved.lastPrice !== cheapest) {
      updateLastPrice(gameID, cheapest).catch((e) => console.warn(e));
    }
  }, [saved?.lastPrice, cheapest, gameID]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: saved
        ? ({ tintColor }) => (
            <IconButton
              icon="trash-bin"
              size={24}
              color={tintColor}
              onPress={confirmRemove}
            />
          )
        : undefined,
    });
  }, [navigation, saved, confirmRemove]);

  async function handleAdd() {
    if (!gameDetail) return;
    try {
      const added = await addGame({
        gameID,
        steamAppID: gameDetail?.info.steamAppID ?? null,
        title: gameDetail!.info.title,
        thumb: gameDetail!.info.thumb,
        priceWhenAdded: cheapest,
        lastPrice: cheapest,
        normalPrice: cheapestDeal ? Number(cheapestDeal.retailPrice) : null,
      });
      Toast.show({
        type: added ? "success" : "info",
        text1: added ? "Added to backlog" : "Already in your backlog",
      });
    } catch {
      Toast.show({ type: "error", text1: "Could not add the game" });
    }
  }

  if (!gameDetail && !saved) {
    return (
      <View style={styles.center}>
        {loading ? (
          <ActivityIndicator size="large" color={theme.colors.primary400} />
        ) : (
          <Text style={styles.message}>{error ?? "Game not found"}</Text>
        )}
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <GameCover
        steamAppID={gameDetail?.info.steamAppID ?? saved?.steamAppID}
        thumb={gameDetail?.info.thumb ?? saved?.thumb}
      />
      <Text style={styles.title}>{gameDetail?.info.title ?? saved?.title}</Text>
      <CheapestPriceCard
        price={currentPrice}
        storeName={
          cheapestDeal ? (stores[cheapestDeal.storeID] ?? "a store") : undefined
        }
        lowestEver={
          gameDetail ? Number(gameDetail.cheapestPriceEver.price) : null
        }
        stale={!!error && !!saved}
      />

      {saved ? (
        <>
          <Text style={styles.sectionLabel}>Status</Text>
          <StatusSelector
            value={saved.status}
            onChange={(s) =>
              updateStatus(gameID, s).catch(() =>
                Toast.show({
                  type: "error",
                  text1: "Could not update the status",
                }),
              )
            }
          />

          {saved.status === "not_own" && (
            <TargetPriceInput gameID={gameID} targetPrice={saved.targetPrice} />
          )}

          <View style={styles.card}>
            {saved.priceWhenAdded != null && (
              <Text style={styles.muted}>
                Price when added {format(saved.priceWhenAdded)}
              </Text>
            )}
            <Text style={styles.muted}>
              Added {new Date(saved.addedAt).toLocaleDateString()}
            </Text>
          </View>
        </>
      ) : (
        savedReady &&
        !saved &&
        gameDetail && <Button onPress={handleAdd}>Add to backlog</Button>
      )}
      <StorePriceList deals={deals} stores={stores} />
    </ScrollView>
  );
}

const makeStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.primary700,
    },
    content: {
      padding: 24,
      gap: 12,
      paddingBottom: 48,
    },
    center: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: theme.colors.primary700,
    },
    message: {
      color: theme.colors.textMuted,
      fontSize: 14,
      textAlign: "center",
    },
    title: {
      fontSize: 24,
      fontWeight: "bold",
      textAlign: "center",
      color: theme.colors.text,
      marginTop: 4,
    },
    card: {
      padding: 16,
      gap: 4,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
    },
    muted: {
      fontSize: 13,
      color: theme.colors.textMuted,
    },
    sectionLabel: {
      fontSize: 15,
      fontWeight: "bold",
      color: theme.colors.text,
      marginTop: 8,
    },
  });
