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
  const [tension, setTension] = useState("230");
  const [typeCourant, setTypeCourant] = useState("monophase");
  const [longueur, setLongueur] = useState("");
  const [resultat, setResultat] = useState(null);

  const [activeTab, setActiveTab] = useState("disjoncteur");
  const [intensiteChute, setIntensiteChute] = useState("");
  const [longueurChute, setLongueurChute] = useState("");
  const [sectionChute, setSectionChute] = useState("2.5");
  const [materiau, setMateriau] = useState("cuivre");
  const [typeCourantChute, setTypeCourantChute] = useState("monophase");
  const [tensionChute, setTensionChute] = useState("230");
  const [resultatChute, setResultatChute] = useState(null);

  const calculerDisjoncteur = () => {
    const p = parseFloat(puissance);
    const u = parseFloat(tension);
    const l = parseFloat(longueur);

    if (!p || !u || !l) {
      setResultat("⚠️ Veuillez entrer des valeurs valides.");
      return;
    }

    let intensite;
    if (typeCourant === "monophase") {
      intensite = p / u;
    } else if (typeCourant === "triphase") {
      intensite = p / (u * Math.sqrt(3));
    }

    let section = 1.5;
    if (intensite > 10 || l > 20) section = 2.5;
    if (intensite > 16 || l > 30) section = 4;
    if (intensite > 25 || l > 50) section = 6;
    if (intensite > 32 || l > 80) section = 10;
    if (intensite > 50) section = 16;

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

  const calculerChuteTension = () => {
    const i = parseFloat(intensiteChute);
    const l = parseFloat(longueurChute);
    const s = parseFloat(sectionChute);
    const u = parseFloat(tensionChute);

    if (!i || !l || !s || !u) {
      setResultatChute("⚠️ Veuillez entrer des valeurs valides.");
      return;
    }

    const resistivite = materiau === "cuivre" ? 0.0175 : 0.029;
    const resistance = (resistivite * l) / s;

    let chuteTension;
    if (typeCourantChute === "monophase") {
      chuteTension = 2 * resistance * i;
    } else {
      chuteTension = Math.sqrt(3) * resistance * i;
    }

    const pourcentageChute = (chuteTension / u) * 100;
    const tensionFinale = u - chuteTension;

    let evaluation = "";
    let couleur = "#27ae60";

    if (pourcentageChute <= 3) {
      evaluation = "✅ Conforme RGIE (≤ 3%)";
      couleur = "#27ae60";
    } else if (pourcentageChute <= 5) {
      evaluation = "⚠️ Limite acceptable (≤ 5%)";
      couleur = "#f39c12";
    } else {
      evaluation = "❌ Non conforme (> 5%)";
      couleur = "#e74c3c";
    }

    setResultatChute({
      chuteTension: chuteTension.toFixed(2),
      pourcentageChute: pourcentageChute.toFixed(2),
      tensionFinale: tensionFinale.toFixed(1),
      resistance: resistance.toFixed(4),
      evaluation: evaluation,
      couleur: couleur,
      materiau: materiau,
      typeCourant: typeCourantChute,
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>��� Calculateur électrique</Text>

      <View style={styles.tabContainer}>
        <Button
          title="⚡ Disjoncteur"
          onPress={() => setActiveTab("disjoncteur")}
          color={activeTab === "disjoncteur" ? "#3498db" : "#95a5a6"}
        />
        <View style={styles.tabSeparator} />
        <Button
          title="��� Chute tension"
          onPress={() => setActiveTab("chute")}
          color={activeTab === "chute" ? "#3498db" : "#95a5a6"}
        />
      </View>

      {activeTab === "disjoncteur" && (
        <View>
          <Text style={styles.sectionTitle}>⚡ Calculateur de disjoncteur</Text>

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
              <Text style={styles.resultTitle}>��� Résultats du calcul :</Text>

              <View style={styles.resultItem}>
                <Text style={styles.resultLabel}>⚡ Intensité calculée :</Text>
                <Text style={styles.resultValue}>{resultat.intensite} A</Text>
              </View>

              <View style={styles.resultItem}>
                <Text style={styles.resultLabel}>
                  ��� Disjoncteur recommandé :
                </Text>
                <Text style={styles.resultValue}>{resultat.disjoncteur}</Text>
              </View>

              <View style={styles.resultItem}>
                <Text style={styles.resultLabel}>��� Section de câble :</Text>
                <Text style={styles.resultValue}>{resultat.section} mm²</Text>
              </View>

              <View style={styles.resultItem}>
                <Text style={styles.resultLabel}>
                  ���️ Type de protection :
                </Text>
                <Text style={styles.resultValue}>
                  {resultat.typeProtection}
                </Text>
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
        </View>
      )}

      {activeTab === "chute" && (
        <View>
          <Text style={styles.sectionTitle}>
            ��� Calculateur de chute de tension
          </Text>

          <Text style={styles.label}>Intensité (A)</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={intensiteChute}
            onChangeText={setIntensiteChute}
            placeholder="Ex: 16"
          />

          <Text style={styles.label}>Longueur (m)</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={longueurChute}
            onChangeText={setLongueurChute}
            placeholder="Ex: 50"
          />

          <Text style={styles.label}>Section du câble (mm²)</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={sectionChute}
              style={styles.picker}
              onValueChange={(itemValue) => setSectionChute(itemValue)}
            >
              <Picker.Item label="1,5 mm²" value="1.5" />
              <Picker.Item label="2,5 mm²" value="2.5" />
              <Picker.Item label="4 mm²" value="4" />
              <Picker.Item label="6 mm²" value="6" />
              <Picker.Item label="10 mm²" value="10" />
              <Picker.Item label="16 mm²" value="16" />
              <Picker.Item label="25 mm²" value="25" />
              <Picker.Item label="35 mm²" value="35" />
            </Picker>
          </View>

          <Text style={styles.label}>Matériau du conducteur</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={materiau}
              style={styles.picker}
              onValueChange={(itemValue) => setMateriau(itemValue)}
            >
              <Picker.Item label="Cuivre (Cu)" value="cuivre" />
              <Picker.Item label="Aluminium (Al)" value="aluminium" />
            </Picker>
          </View>

          <Text style={styles.label}>Type de courant</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={typeCourantChute}
              style={styles.picker}
              onValueChange={(itemValue) => setTypeCourantChute(itemValue)}
            >
              <Picker.Item label="Monophasé" value="monophase" />
              <Picker.Item label="Triphasé" value="triphase" />
            </Picker>
          </View>

          <Text style={styles.label}>Tension nominale (V)</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={tensionChute}
            onChangeText={setTensionChute}
            placeholder="Ex: 230"
          />

          <Button
            title="Calculer chute de tension"
            onPress={calculerChuteTension}
          />

          {resultatChute && typeof resultatChute === "object" && (
            <View style={styles.resultContainer}>
              <Text style={styles.resultTitle}>
                ��� Résultats chute de tension :
              </Text>

              <View style={styles.resultItem}>
                <Text style={styles.resultLabel}>��� Chute de tension :</Text>
                <Text style={styles.resultValue}>
                  {resultatChute.chuteTension} V
                </Text>
              </View>

              <View style={styles.resultItem}>
                <Text style={styles.resultLabel}>��� Pourcentage :</Text>
                <Text
                  style={[styles.resultValue, { color: resultatChute.couleur }]}
                >
                  {resultatChute.pourcentageChute} %
                </Text>
              </View>

              <View style={styles.resultItem}>
                <Text style={styles.resultLabel}>⚡ Tension finale :</Text>
                <Text style={styles.resultValue}>
                  {resultatChute.tensionFinale} V
                </Text>
              </View>

              <View style={styles.resultItem}>
                <Text style={styles.resultLabel}>��� Résistance :</Text>
                <Text style={styles.resultValue}>
                  {resultatChute.resistance} Ω
                </Text>
              </View>

              <View
                style={[
                  styles.evaluationContainer,
                  { borderLeftColor: resultatChute.couleur },
                ]}
              >
                <Text
                  style={[
                    styles.evaluationText,
                    { color: resultatChute.couleur },
                  ]}
                >
                  {resultatChute.evaluation}
                </Text>
              </View>

              <View style={styles.infoContainer}>
                <Text style={styles.infoTitle}>ℹ️ Formules utilisées :</Text>
                <Text style={styles.infoText}>
                  • Résistance : R = ρ × L / S
                </Text>
                <Text style={styles.infoText}>
                  •{" "}
                  {resultatChute.typeCourant === "monophase"
                    ? "Monophasé : ΔU = 2 × R × I"
                    : "Triphasé : ΔU = √3 × R × I"}
                </Text>
                <Text style={styles.infoText}>
                  • Matériau : {resultatChute.materiau} (ρ ={" "}
                  {materiau === "cuivre" ? "0,0175" : "0,029"} Ω.mm²/m)
                </Text>
                <Text style={styles.infoText}>
                  • RGIE : Chute ≤ 3% (résidentiel), ≤ 5% (industriel)
                </Text>
              </View>
            </View>
          )}
        </View>
      )}

      {resultat && typeof resultat === "string" && (
        <Text style={styles.result}>{resultat}</Text>
      )}

      {resultatChute && typeof resultatChute === "string" && (
        <Text style={styles.result}>{resultatChute}</Text>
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
  tabContainer: {
    flexDirection: "row",
    marginBottom: 20,
    backgroundColor: "#ecf0f1",
    borderRadius: 8,
    padding: 5,
  },
  tabSeparator: {
    width: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#3498db",
    textAlign: "center",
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
  evaluationContainer: {
    marginTop: 15,
    padding: 12,
    backgroundColor: "#fff",
    borderRadius: 8,
    borderLeftWidth: 4,
  },
  evaluationText: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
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
