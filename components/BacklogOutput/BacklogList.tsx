import { FlatList, ListRenderItemInfo, Text, View } from "react-native";
import { GameBacklog } from "../../db/schema";
import BacklogItem from "./BacklogItem";

interface BacklogListProp {
  backlogs: GameBacklog[];
}

function renderBacklogItem(itemData: ListRenderItemInfo<GameBacklog>) {
  return <BacklogItem {...itemData.item} />;
}

export default function BacklogList({ backlogs }: BacklogListProp) {
  return (
    <FlatList
      data={backlogs}
      renderItem={renderBacklogItem}
      keyExtractor={(item) => item.gameID}
      contentContainerStyle={{ paddingBottom: 24 }}
    />
  );
}
