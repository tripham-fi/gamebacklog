import React, { useEffect, useState } from "react";
import { useTheme } from "../../store/theme-context";
import { useCurrency } from "../../store/currency-context";
import { updateTargetPrice } from "../../db/games";
import { Keyboard, StyleSheet, Text, View } from "react-native";
import Toast from "react-native-toast-message";
import Input from "../UI/Input";
import Button from "../UI/Button";
import { Theme } from "../../constants/styles";

type Props = {
  gameID: string;
  targetPrice: number | null;
};

export default function TargetPriceInput({ gameID, targetPrice }: Props) {
  const { theme } = useTheme();
  const { rate, currency } = useCurrency();
  const styles = makeStyles(theme);

  const currentTarget =
    targetPrice != null ? (targetPrice * rate).toFixed(2) : "";
  const [text, setText] = useState(currentTarget);

  useEffect(() => {
    setText(currentTarget);
  }, [currentTarget]);

  const normalized = text.trim().replace(",", ".");
  const changed = normalized !== currentTarget;

  async function save() {
    if (!changed) return;
    try {
      if (normalized === "") {
        await updateTargetPrice(gameID, null);
        Toast.show({ type: "info", text1: "Target price removed" });
        Keyboard.dismiss();
        return;
      }
      const value = Number(normalized);
      if (!(value > 0)) {
        Toast.show({ type: "error", text1: "Enter a price above 0" });
        return;
      }
      await updateTargetPrice(gameID, value / rate);
      Toast.show({ type: "success", text1: "Target price saved" });
      Keyboard.dismiss();
    } catch {
      Toast.show({ type: "error", text1: "Could not save the target price" });
    }
  }

  return (
    <View>
      <Text style={styles.label}>Target price ({currency})</Text>
      <View style={styles.row}>
        <Input
          value={text}
          onChangeText={setText}
          onSubmitEditing={save}
          keyboardType="decimal-pad"
          placeholder="No target"
          propStyle={styles.input}
        />
        <Button onPress={save} disabled={!changed} style={styles.button}>
          Save
        </Button>
      </View>
    </View>
  );
}

const makeStyles = (theme: Theme) =>
  StyleSheet.create({
    label: {
      fontSize: 12,
      color: theme.colors.textMuted,
      marginBottom: 4,
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    input: {
      flex: 1,
      margin: 0,
    },
    button: {
      minWidth: 80,
    },
  });
