import React from "react";
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, View } from "react-native";

const cards = [
  { bank: "HDFC Bank", variant: "Add your card variant", type: "Credit / Debit" },
  { bank: "ICICI Bank", variant: "Add your card variant", type: "Credit / Debit" }
];

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.eyebrow}>CARDWISE</Text>
        <Text style={styles.title}>Find the best card.</Text>
        <Text style={styles.subtitle}>Compare offers across the cards you own.</Text>

        <TextInput
          placeholder="Search brands or products"
          placeholderTextColor="#8b95a7"
          style={styles.search}
        />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your cards</Text>
          <Text style={styles.action}>Add card +</Text>
        </View>

        {cards.map((card) => (
          <View key={card.bank} style={styles.card}>
            <Text style={styles.cardBank}>{card.bank}</Text>
            <Text style={styles.cardVariant}>{card.variant}</Text>
            <Text style={styles.cardType}>{card.type}</Text>
          </View>
        ))}

        <View style={styles.note}>
          <Text style={styles.noteTitle}>Your best-card recommendation</Text>
          <Text style={styles.noteText}>
            Search for a merchant or product to compare eligible offers. Recommendations will appear here once the API is connected.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f7f8fa" },
  container: { padding: 22, paddingTop: 36 },
  eyebrow: { color: "#5267d8", fontWeight: "800", letterSpacing: 2, fontSize: 12 },
  title: { color: "#172033", fontSize: 30, fontWeight: "800", marginTop: 12 },
  subtitle: { color: "#667085", fontSize: 15, marginTop: 8, marginBottom: 24 },
  search: { backgroundColor: "white", borderColor: "#e2e8f0", borderWidth: 1, borderRadius: 13, padding: 16, fontSize: 15 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 30, marginBottom: 12 },
  sectionTitle: { fontSize: 19, fontWeight: "700", color: "#172033" },
  action: { color: "#5267d8", fontWeight: "700" },
  card: { backgroundColor: "white", borderRadius: 14, borderWidth: 1, borderColor: "#e2e8f0", padding: 18, marginBottom: 10 },
  cardBank: { fontSize: 17, fontWeight: "700", color: "#172033" },
  cardVariant: { color: "#475467", marginTop: 8 },
  cardType: { color: "#98a2b3", marginTop: 4, fontSize: 12 },
  note: { backgroundColor: "#eef2ff", borderRadius: 14, padding: 18, marginTop: 20 },
  noteTitle: { color: "#26377a", fontWeight: "700", fontSize: 16 },
  noteText: { color: "#475467", lineHeight: 21, marginTop: 8 }
});
