import * as ImagePicker from "expo-image-picker";
import { addDoc, collection } from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { useState } from "react";
import { ActivityIndicator, Alert, Button, Image, StyleSheet, TextInput, View } from "react-native";
import { db, storage } from "../firebase";

export default function AddProduct({ navigation }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [imageUri, setImageUri] = useState(null);
  const [uploading, setUploading] = useState(false);

  async function pickImage() {
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.7 });
    if (!res.cancelled) setImageUri(res.uri);
  }

  async function uploadImageAsync(uri) {
    const resp = await fetch(uri);
    const blob = await resp.blob();
    const fileRef = ref(storage, `products/${Date.now()}.jpg`);
    await uploadBytes(fileRef, blob);
    const url = await getDownloadURL(fileRef);
    return url;
  }

  async function handleSave() {
    if (!name || !price || !imageUri) {
      Alert.alert("Preencha nome, preço e imagem");
      return;
    }
    setUploading(true);
    try {
      const url = await uploadImageAsync(imageUri);
      await addDoc(collection(db, "products"), {
        name,
        price: parseFloat(price),
        description,
        image: url,
        createdAt: new Date()
      });
      Alert.alert("Produto salvo!");
      navigation.goBack();
    } catch (e) {
      console.error(e);
      Alert.alert("Erro ao salvar");
    } finally {
      setUploading(false);
    }
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Button title="Escolher imagem" onPress={pickImage} />
      {imageUri && <Image source={{ uri: imageUri }} style={{ width: 200, height: 200, marginTop: 12 }} />}
      <TextInput placeholder="Nome" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Preço (ex: 199.90)" value={price} onChangeText={setPrice} keyboardType="decimal-pad" style={styles.input} />
      <TextInput placeholder="Descrição" value={description} onChangeText={setDescription} style={[styles.input, {height:100}]} multiline />
      {uploading ? <ActivityIndicator /> : <Button title="Salvar Produto" onPress={handleSave} />}
    </View>
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1, borderColor: "#ddd", padding: 10, marginTop: 12, borderRadius: 6 }
});
