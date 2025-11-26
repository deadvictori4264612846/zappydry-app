import React from "react";
import { View, Text, Image, StyleSheet, ScrollView } from "react-native";

export default function ProductDetail({ route }) {
  const { product } = route.params || { product: {} };
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      {product.image && <Image source={{ uri: product.image }} style={styles.image} />}
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>R$ {product.price ? Number(product.price).toFixed(2) : "0.00"}</Text>
      <Text style={{ marginTop: 12 }}>{product.description}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  image: { width: "100%", height: 300, borderRadius: 8 },
  name: { fontSize: 22, fontWeight: "bold", marginTop: 12 },
  price: { fontSize: 18, fontWeight: "600", marginTop: 6 }
});
