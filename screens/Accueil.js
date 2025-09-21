import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function Accueil({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔌 Application Électricien</Text>
      <Button title="📘 Guide RGIE" onPress={() => navigation.navigate("RgieGuide")} />
      <Button title="✅ Check-list Conformité" onPress={() => navigation.navigate("Checklist")} />
      <Button title="🧮 Calculateur" onPress={() => navigation.navigate("Calculateur")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
  },
});
