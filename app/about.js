// app/about.js
import React from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function About() {
  const router = useRouter();
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Sobre a ZappyDry</Text>

      <Text style={styles.boldMiddle}>
        Nossa loja ZappyDry surgiu na matéria da professora Tacyana para os apaixonados em camisas esportivas e claro em times de futebol.
      </Text>

      <Text style={styles.paragraph}>
        Nosso criador foi o Victor Lucas Ferreira Batista Acioli, 23 anos, nascido em Maceió/AL. O objetivo deste aplicativo é disponibilizar a paixão pelo futebol para que a peça (camisa) seja usada também dentro da academia e para praticar esportes em geral.
      </Text>

      <TouchableOpacity onPress={() => router.back()} style={styles.btn}>
        <Text style={styles.btnTxt}>Voltar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingTop: 40 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 12, backgroundColor:"#000", color:"#fff", padding:8, borderRadius:6, alignSelf:"flex-start" },
  boldMiddle: { fontWeight:"700", marginTop: 14, fontSize: 16 },
  paragraph: { marginTop: 12, fontSize: 15, lineHeight: 22, color: "#333" },
  btn: { marginTop: 24, backgroundColor:"#222", padding:12, borderRadius:8, alignSelf:"center" },
  btnTxt: { color:"#fff", fontWeight:"700" }
});
