// app/products/index.js
import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from "react-native";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";
import { useRouter, Link } from "expo-router";
import { useCart } from "../../context/CartContext";

const SIZES = ["P","M","G"];

export default function ProductsList() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState({}); // { [productId]: "M" }
  const router = useRouter();
  const { addToCart, items } = useCart();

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

  function onSelectSize(productId, size) {
    setSelectedSize(prev => ({ ...prev, [productId]: size }));
  }

  function handleAdd(product) {
    const size = selectedSize[product.id] || "M";
    // normalizar campo imagem
    const p = { id: product.id, nome: product.nome, preco: product.preco, imagem: product.imagem || product.image || product.imageUrl || "" };
    addToCart(p, size);
    // feedback simples (pode usar Toast)
    console.log("Adicionado ao carrinho:", p.nome, "size:", size);
  }

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" /></View>;

  return (
    <View style={{flex:1}}>
      <ScrollView style={styles.container} contentContainerStyle={{paddingBottom: 30}}>
        <Text style={styles.title}>Lista de Produtos</Text>

        {produtos.length === 0 && <Text style={styles.empty}>Nenhum produto cadastrado ainda.</Text>}

        {produtos.map((item) => {
          const imageUrl = item.imagem || item.image || item.imageUrl || item.photo || "";
          const sel = selectedSize[item.id] || "M";
          return (
            <View key={item.id} style={styles.card}>
              <TouchableOpacity onPress={() => router.push(`/product/${item.id}`)}>
                <Image source={{ uri: imageUrl || "https://via.placeholder.com/600x300?text=Sem+imagem" }} style={styles.img} resizeMode="cover" />
              </TouchableOpacity>

              <View style={styles.cardBody}>
                <Text style={styles.nome}>{item.nome}</Text>
                <Text style={styles.preco}>R$ {item.preco ? Number(item.preco).toFixed(2) : "0.00"}</Text>

                <View style={styles.sizesRow}>
                  {SIZES.map(s => (
                    <TouchableOpacity
                      key={s}
                      style={[styles.sizeBtn, sel === s && styles.sizeBtnActive]}
                      onPress={() => onSelectSize(item.id, s)}
                    >
                      <Text style={[styles.sizeTxt, sel === s && styles.sizeTxtActive]}>{s}</Text>
                    </TouchableOpacity>
                  ))}
                </View>

                <TouchableOpacity style={styles.addBtn} onPress={() => handleAdd(item)}>
                  <Text style={styles.addTxt}>Adicionar ao carrinho</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* botão flutuante do carrinho */}
      <TouchableOpacity style={styles.cartFab} onPress={() => router.push("/cart")}>
        <Text style={styles.cartFabTxt}>Carrinho ({items.length})</Text>
      </TouchableOpacity>
    </View>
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
  sizesRow: { flexDirection: "row", marginTop: 10 },
  sizeBtn: { paddingVertical:6, paddingHorizontal:12, borderRadius:6, borderWidth:1, borderColor:"#ccc", marginRight:8 },
  sizeBtnActive: { backgroundColor:"#000", borderColor:"#000" },
  sizeTxt: { fontWeight:"600" },
  sizeTxtActive: { color:"#fff" },
  addBtn: { marginTop:10, backgroundColor:"#0b74ff", paddingVertical:10, borderRadius:8, alignItems:"center" },
  addTxt: { color:"#fff", fontWeight:"700" },
  empty: { textAlign:"center", marginTop:20, color:"#666" },
  cartFab: { position:"absolute", right:14, bottom:18, backgroundColor:"#222", paddingVertical:12, paddingHorizontal:14, borderRadius:30, elevation:4 },
  cartFabTxt: { color:"#fff", fontWeight:"700" }
});
