import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function Calculateur() {
  const [puissance, setPuissance] = useState("");
  const [tension, setTension] = useState("230"); // 230V par défaut
  const [typeCourant, setTypeCourant] = useState("monophase"); // monophasé par défaut
  const [longueur, setLongueur] = useState("");
  const [resultat, setResultat] = useState(null);

  const calculerDisjoncteur = () => {
    const p = parseFloat(puissance);
    const u = parseFloat(tension);
    const l = parseFloat(longueur);

    if (!p || !u || !l) {
      setResultat("⚠️ Veuillez entrer des valeurs valides.");
      return;
    }

    // Calcul de l'intensité selon le type de courant
    let intensite;
    if (typeCourant === "monophase") {
      intensite = p / u; // I = P / U
    } else if (typeCourant === "triphase") {
      intensite = p / (u * Math.sqrt(3)); // I = P / (U * √3)
    }

    // Calcul de la section du câble
    let section = 1.5;
    if (intensite > 10 || l > 20) section = 2.5;
    if (intensite > 16 || l > 30) section = 4;
    if (intensite > 25 || l > 50) section = 6;
    if (intensite > 32 || l > 80) section = 10;
    if (intensite > 50) section = 16;

    // Choix du disjoncteur (calibre supérieur à l'intensité calculée)
    let disjoncteur;
    if (intensite <= 6) disjoncteur = "6A";
    else if (intensite <= 10) disjoncteur = "10A";
    else if (intensite <= 16) disjoncteur = "16A";
    else if (intensite <= 20) disjoncteur = "20A";
    else if (intensite <= 25) disjoncteur = "25A";
    else if (intensite <= 32) disjoncteur = "32A";
    else if (intensite <= 40) disjoncteur = "40A";
    else if (intensite <= 50) disjoncteur = "50A";
    else if (intensite <= 63) disjoncteur = "63A";
    else disjoncteur = "> 63A (contactez un professionnel)";

    // Type de protection selon l'usage
    let typeProtection = "Courbe C (usage standard)";
    if (intensite > 32) typeProtection = "Courbe D (moteurs/transformateurs)";
    if (p < 500) typeProtection = "Courbe B (éclairage/électronique)";

    setResultat({
      intensite: intensite.toFixed(2),
      section: section,
      disjoncteur: disjoncteur,
      typeProtection: typeProtection,
      typeCourant: typeCourant,
      tension: tension,
      puissance: p,
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🧮 Calculateur électrique</Text>

      <Text style={styles.label}>Puissance (W)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={puissance}
        onChangeText={setPuissance}
        placeholder="Ex: 3000"
      />

      <Text style={styles.label}>Tension (V)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={tension}
        onChangeText={setTension}
        placeholder="Ex: 230"
      />

      <Text style={styles.label}>Type de courant</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={typeCourant}
          style={styles.picker}
          onValueChange={(itemValue) => setTypeCourant(itemValue)}
        >
          <Picker.Item label="Monophasé (230V)" value="monophase" />
          <Picker.Item label="Triphasé (400V)" value="triphase" />
        </Picker>
      </View>

      <Text style={styles.label}>Longueur du câble (m)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={longueur}
        onChangeText={setLongueur}
        placeholder="Ex: 25"
      />

      <Button
        title="Calculer disjoncteur et section"
        onPress={calculerDisjoncteur}
      />

      {resultat && typeof resultat === "object" && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>📊 Résultats du calcul :</Text>

          <View style={styles.resultItem}>
            <Text style={styles.resultLabel}>⚡ Intensité calculée :</Text>
            <Text style={styles.resultValue}>{resultat.intensite} A</Text>
          </View>

          <View style={styles.resultItem}>
            <Text style={styles.resultLabel}>🔌 Disjoncteur recommandé :</Text>
            <Text style={styles.resultValue}>{resultat.disjoncteur}</Text>
          </View>

          <View style={styles.resultItem}>
            <Text style={styles.resultLabel}>📏 Section de câble :</Text>
            <Text style={styles.resultValue}>{resultat.section} mm²</Text>
          </View>

          <View style={styles.resultItem}>
            <Text style={styles.resultLabel}>🛡️ Type de protection :</Text>
            <Text style={styles.resultValue}>{resultat.typeProtection}</Text>
          </View>

          <View style={styles.infoContainer}>
            <Text style={styles.infoTitle}>
              ℹ️ Informations complémentaires :
            </Text>
            <Text style={styles.infoText}>
              • Formule utilisée ({resultat.typeCourant}) :{" "}
              {resultat.typeCourant === "monophase"
                ? "I = P / U"
                : "I = P / (U × √3)"}
            </Text>
            <Text style={styles.infoText}>
              • Toujours prévoir une marge de sécurité de 20%
            </Text>
            <Text style={styles.infoText}>
              • Vérifier la chute de tension sur la longueur
            </Text>
            <Text style={styles.infoText}>
              • Consulter un électricien pour validation
            </Text>
          </View>
        </View>
      )}

      {resultat && typeof resultat === "string" && (
        <Text style={styles.result}>{resultat}</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#2c3e50",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 5,
    color: "#34495e",
  },
  input: {
    borderWidth: 1,
    borderColor: "#bdc3c7",
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: "#f8f9fa",
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#bdc3c7",
    borderRadius: 8,
    marginBottom: 15,
    backgroundColor: "#f8f9fa",
  },
  picker: {
    height: 50,
  },
  resultContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#e8f5e8",
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: "#27ae60",
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#27ae60",
  },
  resultItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    paddingVertical: 5,
  },
  resultLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2c3e50",
    flex: 1,
  },
  resultValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#27ae60",
    textAlign: "right",
    flex: 1,
  },
  infoContainer: {
    marginTop: 15,
    padding: 10,
    backgroundColor: "#e3f2fd",
    borderRadius: 8,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#1976d2",
  },
  infoText: {
    fontSize: 14,
    color: "#424242",
    marginBottom: 3,
  },
  result: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: "bold",
    color: "#e74c3c",
    textAlign: "center",
  },
});
