import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet, ScrollView, ActivityIndicator, TouchableOpacity } from "react-native";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function ProductDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [produto, setProduto] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    let mounted = true;
    async function carregar() {
      try {
        const dref = doc(db, "produtos", id);
        const snap = await getDoc(dref);
        if (snap.exists()) {
          if (mounted) setProduto({ id: snap.id, ...snap.data() });
        } else {
          if (mounted) setProduto(null);
        }
      } catch (e) {
        console.error("Erro ao buscar produto:", e);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    carregar();
    return () => { mounted = false; };
  }, [id]);

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" /></View>;
  if (!produto) return (
    <View style={styles.center}>
      <Text>Produto não encontrado.</Text>
      <TouchableOpacity onPress={() => router.back()} style={styles.btnBack}><Text style={styles.btnText}>Voltar</Text></TouchableOpacity>
    </View>
  );

  const imageUrl = produto.imagem || produto.image || produto.imageUrl || produto.photo || "";

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {imageUrl ? <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="cover" /> : <View style={[styles.image, {justifyContent:"center",alignItems:"center"}]}><Text>Sem imagem</Text></View>}
      <View style={styles.content}>
        <Text style={styles.title}>{produto.nome}</Text>
        <Text style={styles.price}>R$ {produto.preco ? Number(produto.preco).toFixed(2) : "0.00"}</Text>
        <Text style={styles.mediumBold}>{produto.descricao || "Sem descrição disponível."}</Text>
      </View>

      <TouchableOpacity onPress={() => router.back()} style={styles.btnBack}>
        <Text style={styles.btnText}>Voltar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingBottom: 40 },
  center: { flex:1, justifyContent:"center", alignItems:"center", padding:20 },
  image: { width: "100%", height: 320 },
  content: { padding: 18 },
  title: { fontSize: 26, fontWeight: "700", backgroundColor: "#000", color: "#fff", padding: 6, borderRadius: 4 },
  price: { fontSize: 20, fontWeight: "600", marginTop: 12 },
  mediumBold: { marginTop: 14, fontWeight: "700", lineHeight: 22 },
  btnBack: { marginTop: 24, alignSelf:"center", backgroundColor:"#222", paddingVertical:10, paddingHorizontal:20, borderRadius:8 },
  btnText: { color:"#fff", fontWeight:"700" }
});
