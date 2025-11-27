// app/cart.js
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Image } from "react-native";
import { useRouter } from "expo-router";
import { useCart } from "../context/CartContext"; // importa do context/CartContext.js

export default function CartPage() {
  const { items, total, clearCart } = useCart();
  const router = useRouter();

  function renderItem({ item, index }) {
    return (
      <View style={styles.item}>
        <Image source={{ uri: item.imagem || "https://via.placeholder.com/200x120?text=Sem+imagem" }} style={styles.img} />
        <View style={{flex:1, marginLeft:12}}>
          <Text style={styles.name}>{item.nome}</Text>
          <Text style={styles.size}>Tamanho: {item.size}</Text>
          <Text style={styles.price}>R$ {Number(item.preco).toFixed(2)}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Voltar para a lista */}
      <TouchableOpacity onPress={() => router.push("/products")} style={styles.backBtn}>
        <Text style={styles.backText}>← Voltar para produtos</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Carrinho</Text>

      {items.length === 0 ? (
        <View style={{alignItems:"center", marginTop:40}}>
          <Text style={{color:"#666"}}>Seu carrinho está vazio.</Text>
          <TouchableOpacity style={styles.viewBtn} onPress={() => router.push("/products")}>
            <Text style={{color:"#fff", fontWeight:"700"}}>Ver produtos</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList data={items} keyExtractor={(it, idx) => it.id + idx} renderItem={renderItem} contentContainerStyle={{paddingBottom:20}} />

          <View style={styles.summary}>
            <Text style={styles.summaryText}>Frete: <Text style={{fontWeight:"700"}}>Grátis</Text></Text>
            <Text style={styles.summaryText}>Total: <Text style={{fontWeight:"700"}}>R$ {Number(total).toFixed(2)}</Text></Text>
          </View>

          <TouchableOpacity style={styles.finishBtn} onPress={() => router.push("/checkout")}>
            <Text style={styles.finishTxt}>Finalizar compra</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.clearBtn} onPress={() => clearCart()}>
            <Text style={styles.clearTxt}>Limpar carrinho</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20 },
  backBtn: { marginBottom:8 },
  backText: { color:"#007AFF", fontWeight:"700" },
  title: { fontSize:24, fontWeight:"700", backgroundColor:"#000", color:"#fff", padding:8, borderRadius:6, alignSelf:"flex-start" },
  item: { flexDirection:"row", marginTop:16, borderWidth:1, borderColor:"#eee", padding:10, borderRadius:8, backgroundColor:"#fff" },
  img: { width:120, height:80, borderRadius:6 },
  name: { fontWeight:"700" },
  size: { marginTop:6, color:"#555" },
  price: { marginTop:6, fontWeight:"700" },
  summary: { marginTop:16, padding:12, borderRadius:8, backgroundColor:"#fafafa", borderWidth:1, borderColor:"#eee" },
  summaryText: { fontSize:16, marginBottom:8 },
  finishBtn: { marginTop:14, backgroundColor:"#0b74ff", padding:14, borderRadius:10, alignItems:"center" },
  finishTxt: { color:"#fff", fontWeight:"700" },
  clearBtn: { marginTop:10, alignItems:"center" },
  clearTxt: { color:"#d00", fontWeight:"700" },
  viewBtn: { marginTop:14, backgroundColor:"#222", padding:10, borderRadius:8 }
});
