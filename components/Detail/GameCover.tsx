import { useState } from "react";
import { useTheme } from "../../store/theme-context";
import { steamHeaderUrl } from "../../uti/GameUtils";
import { Image, StyleSheet, View } from "react-native";
import { Theme } from "../../constants/styles";

export default function GameCover({
  steamAppID,
  thumb,
}: {
  steamAppID?: string | null;
  thumb?: string | null;
}) {
  const { theme } = useTheme();
  const styles = makeStyles(theme);
  const [headerFailed, setHeaderFailed] = useState(false);

  const headerUrl = headerFailed ? null : steamHeaderUrl(steamAppID);

  if (headerUrl) {
    return (
      <Image
        source={{ uri: headerUrl }}
        onError={() => setHeaderFailed(true)}
        style={styles.image}
      />
    );
  }
  if (thumb) {
    return <Image source={{ uri: thumb }} style={styles.thumb} />;
  }
  return <View style={styles.noImage} />;
}

const makeStyles = (theme: Theme) =>
  StyleSheet.create({
    thumb: { width: 120, height: 45, borderRadius: 6, alignSelf: "center" },
    image: { width: "100%", aspectRatio: 460 / 215, borderRadius: 12 },
    noImage: {
      width: "100%",
      aspectRatio: 460 / 215,
      borderRadius: 12,
      backgroundColor: theme.colors.divider,
    },
  });
