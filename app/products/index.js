import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from "react-native";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";
import { useRouter } from "expo-router";

export default function ProductsList() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    let mounted = true;
    async function carregar() {
      try {
        if (!db) { setProdutos([]); setLoading(false); return; }
        const ref = collection(db, "produtos");
        const snap = await getDocs(ref);
        const lista = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        if (mounted) setProdutos(lista);
      } catch (e) {
        console.error("Erro ao carregar produtos:", e);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    carregar();
    return () => { mounted = false; };
  }, []);

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" /></View>;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{paddingBottom: 30}}>
      <Text style={styles.title}>Lista de Produtos</Text>

      {produtos.length === 0 && <Text style={styles.empty}>Nenhum produto cadastrado ainda.</Text>}

      {produtos.map((item) => {
        const imageUrl = item.imagem || item.image || item.imageUrl || item.photo || "";
        return (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            onPress={() => {
              // navegação para a tela de detalhe
              try {
                router.push(`/product/${item.id}`);
              } catch (err) {
                console.error("Erro ao navegar para detalhe:", err);
              }
            }}
          >
            <Image source={{ uri: imageUrl || "https://via.placeholder.com/600x300?text=Sem+imagem" }} style={styles.img} resizeMode="cover" />
            <View style={styles.cardBody}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.preco}>R$ {item.preco ? Number(item.preco).toFixed(2) : "0.00"}</Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, marginTop: 20, backgroundColor: "#f7f7f7" },
  center: { flex:1, justifyContent:"center", alignItems:"center" },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 12, backgroundColor: "#000", color: "#fff", padding: 8, borderRadius: 6, alignSelf:"flex-start" },
  card: { marginBottom: 18, borderRadius: 10, overflow: "hidden", borderWidth: 1, borderColor: "#e0e0e0", backgroundColor:"#fff" },
  img: { width: "100%", height: 200 },
  cardBody: { padding: 12 },
  nome: { fontSize: 18, fontWeight: "700" },
  preco: { fontSize: 16, marginTop: 6 },
  empty: { textAlign:"center", marginTop:20, color:"#666" }
});
