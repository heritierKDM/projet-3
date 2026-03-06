import React from 'react';
import { FlatList } from 'react-native';
import MarketListItem from './MarketListItem';

export default function MarketList({ products }) {
  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id}
      numColumns={2}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <MarketListItem product={item} />
      )}
    />
  );
}