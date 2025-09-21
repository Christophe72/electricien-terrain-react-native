import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import rgieData from "../data/rgie.json";

export default function RgieGuide() {
  return (
    <ScrollView style={styles.container}>
      {rgieData.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.titre}>{item.titre}</Text>
          <Text style={styles.desc}>{item.description}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa", padding: 10 },
  card: { marginBottom: 15, padding: 15, backgroundColor: "#fff", borderRadius: 10, elevation: 2 },
  titre: { fontSize: 18, fontWeight: "bold", marginBottom: 5 },
  desc: { fontSize: 14 },
});
