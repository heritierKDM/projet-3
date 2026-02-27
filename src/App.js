import React from "react";
import { SafeAreaView, Text, StyleSheet } from "react-native";
import Market from "./Components/Market/Market";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}> BOUTIQUE HERITIER</Text>
      <Market />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e2e2d8",
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#2c3e50",
  },
});