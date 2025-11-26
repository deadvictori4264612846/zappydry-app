import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, Button, StyleSheet, ActivityIndicator } from "react-native";
import { collection, onSnapshot, query } from "firebase/firestore";
import { db } from "../firebase";

export default function ProductList({ navigation }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // se db for placeholder, evita executar onSnapshot
    if (!db || !collection) {
      setLoading(false);
      return;
    }
    const q = query(collection(db, "products"));
    const unsub = onSnapshot(q, (snapshot) => {
      const itens = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProducts(itens);
      setLoading(false);
    }, (error) => {
      console.error("Firestore onSnapshot error:", error);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("ProductDetail", { product: item })}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={{flex:1}}>
        <Text style={styles.title}>{item.name}</Text>
        <Text>R$ {Number(item.price).toFixed(2)}</Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) return <View style={{flex:1,justifyContent:"center",alignItems:"center"}}><ActivityIndicator size="large" /></View>;

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <Button title="Adicionar Produto" onPress={() => navigation.navigate("AddProduct")} />
      <FlatList data={products} keyExtractor={item => item.id} renderItem={renderItem} contentContainerStyle={{paddingTop:12}} />
      {products.length === 0 && <Text style={{marginTop:20,textAlign:"center"}}>Nenhum produto cadastrado ainda.</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: "row", padding: 8, marginBottom: 10, backgroundColor: "#fff", borderRadius: 8, alignItems:"center" },
  image: { width: 80, height: 80, borderRadius: 8, marginRight: 12 },
  title: { fontWeight: "bold", fontSize: 16, marginBottom: 4 }
});
