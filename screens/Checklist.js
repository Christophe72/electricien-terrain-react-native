import React, { useState } from "react";
import { View, Text, Switch, StyleSheet, ScrollView } from "react-native";

export default function Checklist() {
  // États pour les vérifications
  const [circuitLumiere, setCircuitLumiere] = useState(false);
  const [diff30mA, setDiff30mA] = useState(false);
  const [circuitPrises, setCircuitPrises] = useState(false);
  const [sectionPrises, setSectionPrises] = useState(false);
  const [cuisiniere, setCuisiniere] = useState(false);
  const [chauffeEau, setChauffeEau] = useState(false);
  const [tableauElectrique, setTableauElectrique] = useState(false);
  const [disjoncteurGeneral, setDisjoncteurGeneral] = useState(false);
  const [miseATerre, setMiseATerre] = useState(false);
  const [resistanceTerre, setResistanceTerre] = useState(false);
  const [couleursFilsPH, setCouleursFilsPH] = useState(false);
  const [couleursFils, setCouleursFils] = useState(false);
  const [hauteurPrises, setHauteurPrises] = useState(false);
  const [hauteurInterrupteurs, setHauteurInterrupteurs] = useState(false);
  const [prisesSalleBain, setPrisesSalleBain] = useState(false);
  const [eclairageSalleBain, setEclairageSalleBain] = useState(false);
  const [liaisonEquipotentielle, setLiaisonEquipotentielle] = useState(false);
  const [prisesExterieur, setPrisesExterieur] = useState(false);
  const [eclairageExterieur, setEclairageExterieur] = useState(false);
  const [protectionCourtsCircuits, setProtectionCourtsCircuits] =
    useState(false);
  const [boitesDerivation, setBoitesDerivation] = useState(false);
  const [gaines, setGaines] = useState(false);
  const [chauffageElectrique, setChauffageElectrique] = useState(false);
  const [vmc, setVmc] = useState(false);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>✅ Checklist Conformité RGIE</Text>

      {/* SECTION CIRCUITS */}
      <Text style={styles.sectionTitle}>🔌 CIRCUITS ÉLECTRIQUES</Text>

      <View style={styles.item}>
        <Text style={styles.itemText}>
          Section min. câbles éclairage ≥ 1,5 mm²
        </Text>
        <Switch value={circuitLumiere} onValueChange={setCircuitLumiere} />
      </View>

      <View style={styles.item}>
        <Text style={styles.itemText}>
          Section min. circuit prises ≥ 2,5 mm²
        </Text>
        <Switch value={sectionPrises} onValueChange={setSectionPrises} />
      </View>

      <View style={styles.item}>
        <Text style={styles.itemText}>Max. 8 prises par circuit 2,5 mm²</Text>
        <Switch value={circuitPrises} onValueChange={setCircuitPrises} />
      </View>

      <View style={styles.item}>
        <Text style={styles.itemText}>
          Circuit cuisinière dédié 6 mm² - 32A
        </Text>
        <Switch value={cuisiniere} onValueChange={setCuisiniere} />
      </View>

      <View style={styles.item}>
        <Text style={styles.itemText}>
          Circuit chauffe-eau dédié 2,5 mm² - 20A
        </Text>
        <Switch value={chauffeEau} onValueChange={setChauffeEau} />
      </View>

      <View style={styles.item}>
        <Text style={styles.itemText}>Circuit chauffage selon puissance</Text>
        <Switch
          value={chauffageElectrique}
          onValueChange={setChauffageElectrique}
        />
      </View>

      <View style={styles.item}>
        <Text style={styles.itemText}>Circuit VMC dédié 1,5 mm² - 10A</Text>
        <Switch value={vmc} onValueChange={setVmc} />
      </View>

      {/* SECTION PROTECTIONS */}
      <Text style={styles.sectionTitle}>🛡️ PROTECTIONS</Text>

      <View style={styles.item}>
        <Text style={styles.itemText}>Différentiel 30 mA installé</Text>
        <Switch value={diff30mA} onValueChange={setDiff30mA} />
      </View>

      <View style={styles.item}>
        <Text style={styles.itemText}>Disjoncteur général accessible</Text>
        <Switch
          value={disjoncteurGeneral}
          onValueChange={setDisjoncteurGeneral}
        />
      </View>

      <View style={styles.item}>
        <Text style={styles.itemText}>Protection courts-circuits adaptée</Text>
        <Switch
          value={protectionCourtsCircuits}
          onValueChange={setProtectionCourtsCircuits}
        />
      </View>

      {/* SECTION TABLEAU */}
      <Text style={styles.sectionTitle}>📋 TABLEAU ÉLECTRIQUE</Text>

      <View style={styles.item}>
        <Text style={styles.itemText}>Tableau IP30 minimum</Text>
        <Switch
          value={tableauElectrique}
          onValueChange={setTableauElectrique}
        />
      </View>

      <View style={styles.item}>
        <Text style={styles.itemText}>Hauteur manœuvre 0,9m à 1,8m</Text>
        <Switch
          value={hauteurInterrupteurs}
          onValueChange={setHauteurInterrupteurs}
        />
      </View>

      {/* SECTION TERRE */}
      <Text style={styles.sectionTitle}>🌍 MISE À LA TERRE</Text>

      <View style={styles.item}>
        <Text style={styles.itemText}>Prise de terre installée</Text>
        <Switch value={miseATerre} onValueChange={setMiseATerre} />
      </View>

      <View style={styles.item}>
        <Text style={styles.itemText}>Résistance terre ≤ 30 Ω</Text>
        <Switch value={resistanceTerre} onValueChange={setResistanceTerre} />
      </View>

      <View style={styles.item}>
        <Text style={styles.itemText}>Conducteur terre Cu 16 mm² min.</Text>
        <Switch value={couleursFilsPH} onValueChange={setCouleursFilsPH} />
      </View>

      {/* SECTION CONDUCTEURS */}
      <Text style={styles.sectionTitle}>🔗 CONDUCTEURS</Text>

      <View style={styles.item}>
        <Text style={styles.itemText}>Couleurs : Bleu=N, Vert/Jaune=PE</Text>
        <Switch value={couleursFils} onValueChange={setCouleursFils} />
      </View>

      <View style={styles.item}>
        <Text style={styles.itemText}>Gaines : taux remplissage ≤ 40%</Text>
        <Switch value={gaines} onValueChange={setGaines} />
      </View>

      <View style={styles.item}>
        <Text style={styles.itemText}>Boîtes dérivation accessibles</Text>
        <Switch value={boitesDerivation} onValueChange={setBoitesDerivation} />
      </View>

      {/* SECTION HAUTEURS */}
      <Text style={styles.sectionTitle}>📏 HAUTEURS RÉGLEMENTAIRES</Text>

      <View style={styles.item}>
        <Text style={styles.itemText}>Prises : 5 cm à 1,30 m du sol</Text>
        <Switch value={hauteurPrises} onValueChange={setHauteurPrises} />
      </View>

      <View style={styles.item}>
        <Text style={styles.itemText}>Interrupteurs : 0,9 m à 1,3 m</Text>
        <Switch
          value={hauteurInterrupteurs}
          onValueChange={setHauteurInterrupteurs}
        />
      </View>

      {/* SECTION SALLE DE BAIN */}
      <Text style={styles.sectionTitle}>🚿 SALLE DE BAIN</Text>

      <View style={styles.item}>
        <Text style={styles.itemText}>
          Pas de prises dans rayon 60 cm baignoire
        </Text>
        <Switch value={prisesSalleBain} onValueChange={setPrisesSalleBain} />
      </View>

      <View style={styles.item}>
        <Text style={styles.itemText}>Éclairage IP44 min. volumes 1&2</Text>
        <Switch
          value={eclairageSalleBain}
          onValueChange={setEclairageSalleBain}
        />
      </View>

      <View style={styles.item}>
        <Text style={styles.itemText}>Liaison équipotentielle installée</Text>
        <Switch
          value={liaisonEquipotentielle}
          onValueChange={setLiaisonEquipotentielle}
        />
      </View>

      {/* SECTION EXTÉRIEUR */}
      <Text style={styles.sectionTitle}>🏡 INSTALLATIONS EXTÉRIEURES</Text>

      <View style={styles.item}>
        <Text style={styles.itemText}>Prises extérieures IP55 minimum</Text>
        <Switch value={prisesExterieur} onValueChange={setPrisesExterieur} />
      </View>

      <View style={styles.item}>
        <Text style={styles.itemText}>Éclairage extérieur IP44 minimum</Text>
        <Switch
          value={eclairageExterieur}
          onValueChange={setEclairageExterieur}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#2c3e50",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 15,
    color: "#3498db",
    borderBottomWidth: 2,
    borderBottomColor: "#3498db",
    paddingBottom: 5,
  },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: "#f8f9fa",
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#e9ecef",
  },
  itemText: {
    fontSize: 14,
    flex: 1,
    marginRight: 10,
    color: "#2c3e50",
  },
});
