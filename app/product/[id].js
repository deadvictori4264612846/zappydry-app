// app/product/[id].js
import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
  Easing,
  Dimensions
} from "react-native";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCart } from "../../context/CartContext";

const SIZES = ["P", "M", "G"];
const { width } = Dimensions.get("window");

export default function ProductDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { addToCart } = useCart();

  const [produto, setProduto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState("M");

  // toast animation state/refs
  const [animationVisible, setAnimationVisible] = useState(false);
  const toastOpacity = useRef(new Animated.Value(0)).current;
  const toastTranslate = useRef(new Animated.Value(-8)).current;
  const navTimeoutRef = useRef(null);

  useEffect(() => {
    if (!id) return;
    let mounted = true;
    async function carregar() {
      try {
        const dref = doc(db, "produtos", id); // certifique-se que sua coleção se chama "produtos"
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
    return () => { mounted = false; clearTimeout(navTimeoutRef.current); };
  }, [id]);

  function showToast(msg = "Produto adicionado ao carrinho") {
    setAnimationVisible(true);
    toastOpacity.setValue(0);
    toastTranslate.setValue(-8);
    Animated.parallel([
      Animated.timing(toastOpacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.timing(toastTranslate, { toValue: 0, duration: 200, easing: Easing.out(Easing.quad), useNativeDriver: true })
    ]).start();
  }

  function hideToast(after = 0) {
    // fade out after `after` ms
    navTimeoutRef.current = setTimeout(() => {
      Animated.parallel([
        Animated.timing(toastOpacity, { toValue: 0, duration: 200, useNativeDriver: true }),
        Animated.timing(toastTranslate, { toValue: -8, duration: 200, useNativeDriver: true })
      ]).start(() => setAnimationVisible(false));
    }, after);
  }

  function handleAddToCart() {
    if (!produto) return;
    const imageUrl = produto.imagem || produto.image || produto.imageUrl || produto.photo || "";
    const p = {
      id: produto.id,
      nome: produto.nome || produto.name || "Produto",
      preco: produto.preco ? Number(produto.preco) : Number(produto.price || 0),
      imagem: imageUrl
    };

    addToCart(p, selectedSize);

    // mostrar toast e aguardar antes de navegar
    showToast("Produto adicionado ao carrinho");
    // mantemos o toast visível 1000ms, depois esmaece e navegamos
    hideToast(1000);

    // navegar um pouco depois (dar tempo do usuário ver o toast) — 1200ms
    navTimeoutRef.current = setTimeout(() => {
      router.push("/cart");
    }, 1200);
  }

  if (loading) return (
    <View style={styles.center}><ActivityIndicator size="large" /></View>
  );

  if (!produto) return (
    <View style={styles.center}><Text>Produto não encontrado.</Text></View>
  );

  const imageUrl = produto.imagem || produto.image || produto.imageUrl || produto.photo || "";

  return (
    <View style={{ flex: 1 }}>
      {/* Toast overlay */}
      {animationVisible && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.toast,
            {
              opacity: toastOpacity,
              transform: [{ translateY: toastTranslate }]
            }
          ]}
        >
          <Text style={styles.toastTxt}>Produto adicionado ao carrinho!</Text>
        </Animated.View>
      )}

      <View style={styles.container}>
        {/* botão voltar */}
        <TouchableOpacity style={styles.backBtn} onPress={() => router.push("/products")}>
          <Text style={styles.backText}>← Voltar para produtos</Text>
        </TouchableOpacity>

        {imageUrl ? <Image source={{ uri: imageUrl }} style={styles.image} /> : <View style={[styles.image, {justifyContent:"center",alignItems:"center"}]}><Text>Sem imagem</Text></View>}

        <Text style={styles.title}>{produto.nome}</Text>
        <Text style={styles.price}>R$ {produto.preco ? Number(produto.preco).toFixed(2) : "0.00"}</Text>

        <Text style={styles.mediumBold}>{produto.descricao || "Sem descrição disponível."}</Text>

        <Text style={{ marginTop: 18, fontWeight: "700" }}>Escolha o tamanho:</Text>
        <View style={styles.sizesRow}>
          {SIZES.map(s => {
            const active = selectedSize === s;
            return (
              <TouchableOpacity
                key={s}
                onPress={() => setSelectedSize(s)}
                style={[styles.sizeBtn, active && styles.sizeBtnActive]}
              >
                <Text style={[styles.sizeTxt, active && styles.sizeTxtActive]}>{s}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity style={styles.addBtn} onPress={handleAddToCart}>
          <Text style={styles.addTxt}>Adicionar ao carrinho</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingBottom: 40, padding: 18, flex: 1 },
  center: { flex:1, justifyContent:"center", alignItems:"center", padding:20 },
  backBtn: { marginBottom: 8 },
  backText: { color:"#007AFF", fontWeight:"700" },
  image: { width: width, height: 320, backgroundColor: "#eee" },
  title: { fontSize: 26, fontWeight: "700", backgroundColor: "#000", color: "#fff", padding: 6, borderRadius: 4, marginTop: 12 },
  price: { fontSize: 20, fontWeight: "600", marginTop: 12 },
  mediumBold: { marginTop: 14, fontWeight: "700", lineHeight: 22 },
  sizesRow: { flexDirection: "row", marginTop: 10 },
  sizeBtn: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8, borderWidth: 1, borderColor: "#ccc", backgroundColor: "#fff", marginRight: 8 },
  sizeBtnActive: { backgroundColor: "#000", borderColor: "#000" },
  sizeTxt: { fontWeight: "700", color: "#000" },
  sizeTxtActive: { color: "#fff" },
  addBtn: { marginTop: 14, backgroundColor: "#0b74ff", paddingVertical: 12, borderRadius: 8, alignItems: "center" },
  addTxt: { color: "#fff", fontWeight: "700" },

  // toast
  toast: {
    position: "absolute",
    top: 14,
    left: 20,
    right: 20,
    zIndex: 999,
    backgroundColor: "#222",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
  },
  toastTxt: { color: "#fff", fontWeight: "700" },
});
