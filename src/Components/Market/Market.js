import React from "react";
import { View, Text, StyleSheet } from "react-native";
import MarketList from "./MarketList";

export default function Market() {
  const products = [
    { id: "1", name: " Pommes", price: 2 },
    { id: "2", name: " Bananes", price: 1.5 },
    { id: "3", name: " Mangues", price: 3 },
    { id: "4", name: " Oranges", price: 2.5 },
    { id: "5", name: " Avocat", price: 2.5 },
     { id: "6", name: " Coco", price: 2 },
    { id: "7", name: " Citron", price: 1.5 },
    { id: "8", name: " Anana", price: 3 },
  
  ];

  return (
    <View>
      <Text style={styles.subtitle}>Produits disponibles</Text>
      <MarketList products={products} />
    </View>
  );
}

const styles = StyleSheet.create({
  subtitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#222422",
  },
});