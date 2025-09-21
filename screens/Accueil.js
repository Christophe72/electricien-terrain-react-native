import { View, Text, Button, StyleSheet } from "react-native";

export default function Accueil({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔌 Application Électricien</Text>
      <View style={styles.menu}>
        <View style={styles.menuItem}>
          <Button
            title="📘 Guide RGIE"
            onPress={() => navigation.navigate("RgieGuide")}
          />
        </View>
        <View style={styles.menuItem}>
          <Button
            title="✅ Check-list Conformité"
            onPress={() => navigation.navigate("Checklist")}
          />
        </View>
        <View style={styles.menuItem}>
          <Button
            title="🧮 Calculateur"
            onPress={() => navigation.navigate("Calculateur")}
          />
        </View>
      </View>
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
  menu: {
    width: "100%",
    alignItems: "center",
  },
  menuItem: {
    width: "80%",
    marginVertical: 8,
  },
});
