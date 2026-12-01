import { StyleSheet, Text, View } from "react-native";
import { Theme } from "../../constants/styles";
import { useCurrency } from "../../store/currency-context";
import { useTheme } from "../../store/theme-context";

type Props = {
  price: number | null;
  storeName?: string;
  lowestEver?: number | null;
  stale?: boolean;
};
export default function CheapestPriceCard({
  price,
  storeName,
  lowestEver,
  stale,
}: Props) {
  const { theme } = useTheme();
  const { format } = useCurrency();
  const styles = makeStyles(theme);
  return (
    <View style={styles.card}>
      <Text style={styles.label}>Cheapest now</Text>
      <Text style={styles.bigPrice}>
        {price !== null ? format(price) : "No price"}
      </Text>
      {storeName && <Text style={styles.muted}>at {storeName}</Text>}
      {lowestEver != null && (
        <Text style={styles.muted}>Lowest ever {format(lowestEver)}</Text>
      )}
      {stale && <Text style={styles.muted}>Could not refresh prices</Text>}
    </View>
  );
}
const makeStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      padding: 16,
      gap: 4,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
    },
    label: {
      fontSize: 12,
      color: theme.colors.textMuted,
    },
    bigPrice: {
      fontSize: 32,
      fontWeight: "bold",
      color: theme.colors.primary400,
    },
    muted: {
      fontSize: 13,
      color: theme.colors.textMuted,
    },
  });
