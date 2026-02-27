import React from "react";
import { FlatList } from "react-native";
import MarketListItem from "./MarketListItem";

export default function MarketList({ products }) {
  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <MarketListItem product={item} />}
    />
  );
}