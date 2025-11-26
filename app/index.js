import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function Welcome() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Boas vindas à</Text>
      <Text style={styles.brand}>ZAPPYDRY - Camisas esportivas Dryfit</Text>

      <View style={{height:20}} />

      <TouchableOpacity style={styles.primaryBtn} onPress={() => router.push("/products")}>
        <Text style={styles.primaryTxt}>Acessar produtos da loja</Text>
      </TouchableOpacity>

      <View style={{height:12}} />

      <TouchableOpacity style={styles.secondaryBtn} onPress={() => router.push("/about")}>
        <Text style={styles.secondaryTxt}>Sobre nossa loja</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>Aplicativo feito por um estudante de S.I. — Trabalho para as matérias do Prof. Carlos e Profª Tacyana</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:"center", alignItems:"center", padding:24, backgroundColor:"#fff" },
  title: { fontSize:18, color:"#222" },
  brand: { fontSize:22, fontWeight:"700", marginTop:6, textAlign:"center" },

  primaryBtn: { marginTop:24, backgroundColor:"#0b74ff", paddingVertical:14, paddingHorizontal:24, borderRadius:10 },
  primaryTxt: { color:"#fff", fontWeight:"700", fontSize:16 },

  secondaryBtn: { marginTop:6, borderWidth:1, borderColor:"#0b74ff", paddingVertical:12, paddingHorizontal:22, borderRadius:10 },
  secondaryTxt: { color:"#0057c9ff", fontWeight:"700" },

  footer: { position:"absolute", left:12, bottom:10, fontSize:11, color:"#666" }
});
