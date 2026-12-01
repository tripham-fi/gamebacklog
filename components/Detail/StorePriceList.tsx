import { dealInfo } from "../../constants/types";
import { StyleSheet, Text, View } from "react-native";
import { Theme } from "../../constants/styles";
import { useTheme } from "../../store/theme-context";
import { useCurrency } from "../../store/currency-context";

type Props = {
  deals: dealInfo[];
  stores: Record<string, string>;
};

export default function StorePriceList({ deals, stores }: Props) {
  const { theme } = useTheme();
  const { format } = useCurrency();
  const styles = makeStyles(theme);

  if (deals.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.sectionLabel}>Price by store</Text>
      {deals.map((d) => (
        <View key={d.dealID} style={styles.row}>
          <Text style={styles.storeName}>
            {stores[d.storeID] ?? `Store ${d.storeID}`}
          </Text>
          <Text style={styles.price}>{format(Number(d.price))}</Text>
        </View>
      ))}
    </View>
  );
}

const makeStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
        marginVertical: 12,
        marginHorizontal: 8
    },
    sectionLabel: {
      fontSize: 15,
      fontWeight: "bold",
      color: theme.colors.text,
      marginBottom: 4,
    },
    row: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.divider,
    },
    storeName: {
      fontSize: 14,
      color: theme.colors.text,
    },
    price: {
      fontSize: 14,
      fontWeight: "bold",
      color: theme.colors.text,
    },
  });
