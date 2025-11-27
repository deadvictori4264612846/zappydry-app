// app/checkout.js
import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useCart } from "../context/CartContext";
import { useRouter } from "expo-router";

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const router = useRouter();
  const [method, setMethod] = useState(null); // 'pix' | 'boleto' | null

  function handleConfirm() {
    if (!method) {
      Alert.alert("Escolha um método de pagamento");
      return;
    }

    if (method === "boleto") {
      // decorativo: mostra mensagem e limpa carrinho
      Alert.alert("Boleto enviado", "O boleto foi enviado para seu e-mail. Você tem 3 dias úteis para realizar o pagamento.");
      clearCart();
      router.replace("/products");
    } else if (method === "pix") {
      Alert.alert("PIX confirmado (demo)", "Envie o valor para a chave PIX exibida na tela.");
      clearCart();
      router.replace("/products");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pagamento</Text>

      <Text style={styles.label}>Itens no pedido: <Text style={{fontWeight:"700"}}>{items.length}</Text></Text>
      <Text style={styles.label}>Total: <Text style={{fontWeight:"700"}}>R$ {Number(total).toFixed(2)}</Text></Text>

      <Text style={{marginTop:18, marginBottom:8}}>Escolha o método de pagamento:</Text>

      <TouchableOpacity style={[styles.option, method === "pix" && styles.optionActive]} onPress={() => setMethod("pix")}>
        <Text style={[styles.optionTxt, method === "pix" && styles.optionTxtActive]}>PIX</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.option, method === "boleto" && styles.optionActive]} onPress={() => setMethod("boleto")}>
        <Text style={[styles.optionTxt, method === "boleto" && styles.optionTxtActive]}>Boleto</Text>
      </TouchableOpacity>

      {/* mensagens decorativas */}
      {method === "boleto" && (
        <View style={styles.messageBox}>
          <Text>O boleto será enviado para o seu e-mail. Você tem <Text style={{fontWeight:"700"}}>3 dias úteis</Text> para realizar o pagamento.</Text>
        </View>
      )}

      {method === "pix" && (
        <View style={styles.messageBox}>
          <Text>Envie o pagamento para a chave PIX abaixo:</Text>
          <Text style={styles.pixKey}>82 993417687</Text>
          <Text style={{marginTop:8, color:"#666", fontSize:12}}>Obs: este é um exemplo — pagamento não processado.</Text>
        </View>
      )}

      <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm}>
        <Text style={styles.confirmTxt}>Confirmar pagamento (demo)</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backTxt}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20 },
  title: { fontSize:24, fontWeight:"700", backgroundColor:"#000", color:"#fff", padding:8, borderRadius:6, alignSelf:"flex-start" },
  label: { marginTop:12, fontSize:16 },
  option: { marginTop:12, padding:12, borderWidth:1, borderColor:"#ccc", borderRadius:8 },
  optionActive: { backgroundColor:"#000", borderColor:"#000" },
  optionTxt: { fontWeight:"700" },
  optionTxtActive: { color:"#fff" },
  messageBox: { marginTop:14, padding:12, backgroundColor:"#fafafa", borderWidth:1, borderColor:"#eee", borderRadius:8 },
  pixKey: { marginTop:8, fontWeight:"700", fontSize:18 },
  confirmBtn: { marginTop:20, backgroundColor:"#0b74ff", padding:14, borderRadius:10, alignItems:"center" },
  confirmTxt: { color:"#fff", fontWeight:"700" },
  backBtn: { marginTop:12, alignItems:"center" },
  backTxt: { color:"#222", fontWeight:"700" }
});
