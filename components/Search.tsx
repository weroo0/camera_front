import { Alert, StyleSheet, View, TouchableOpacity, Modal } from 'react-native'
import React, { useState } from 'react'
import { Card, Text, TextInput } from 'react-native-paper';
import { ProductResponse } from '../schemas/productResponse';
import AntDesign from '@expo/vector-icons/AntDesign';
import CameraScreen from './camera';

export default function Search() {

  const [search, setSearch] = useState('');
  const [product , setProduct] = useState<ProductResponse |null>(null);

  const [cameraVisible, setCameraVisible] = useState(false);
  

  const handleBarcodeScanned = (data: string) => {
    setSearch(data);
    setCameraVisible(false);
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-MX', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  async function handleSubmit(){
    

    if (!search){
      Alert.alert("Error", "There is no bar code >:|");
      return;
    }

    try{
      const response = await fetch(`https://inventoryapp-9bcc.onrender.com/products/code/${search}`)

      if (response.status === 404 ){
        Alert.alert("Not found", "No product was found with that code." + response.status);
        return;
      }
      
      const data : ProductResponse = await response.json();
      setProduct(data);
    }catch{
      Alert.alert("Error searching product");
    }
  }
  
  return (
    <View>
      <Modal
        animationType="slide"
        transparent={false}
        visible={cameraVisible}
        onRequestClose={() => setCameraVisible(false)}>
        <CameraScreen onScanned={handleBarcodeScanned} onClose={() => setCameraVisible(false)} />
      </Modal>
      <View style={styles.inputContainer}>
        <TextInput placeholder='Search' value={search} onChangeText={setSearch} onSubmitEditing={handleSubmit} style={styles.input}/>
        <TouchableOpacity style={styles.button_scan} onPress={()=> setCameraVisible(true)}>
          <AntDesign name="camera" size={24} color="white"/>
        </TouchableOpacity>
      </View>
      {product && (
        <Card style={styles.card}>
          <Card.Title title="Información del producto" />
          <Card.Content>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Nombre:</Text>
              <Text style={styles.value}>{product.name_product}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.label}>Marca:</Text>
              <Text style={styles.value}>{product.marca}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.label}>Proveedor:</Text>
              <Text style={styles.value}>{product.proveedor}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.label}>Precio venta:</Text>
              <Text style={styles.value}>${product.precio_venta.toFixed(2)}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.label}>Precio compra:</Text>
              <Text style={styles.value}>${product.precio_compra.toFixed(2)}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.label}>Stock:</Text>
              <Text style={styles.value}>{product.stock} unidades</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.label}>Fecha de compra:</Text>
              <Text style={styles.value}>{formatDate(product.fecha_compra)}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.label}>Fecha de caducidad:</Text>
              <Text style={styles.value}>{formatDate(product.fecha_caducidad)}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.label}>Código de barras:</Text>
              <Text style={styles.value}>{product.codigo_barras}</Text>
            </View>
          </Card.Content>
        </Card>
      )}
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  searchInput: {
    marginBottom: 16,
    backgroundColor: 'white',
  },
  card: {
    marginTop: 8,
    elevation: 4,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  value: {
    fontSize: 16,
    color: '#666',
    flex: 1,
    textAlign: 'right',
  },
    inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius : 8,
    overflow: 'hidden',
    elevation: 2,
    marginVertical: 10,
  },
    input:{
    flex: 1,
    paddingHorizontal: 8,
    height: 48,
    fontSize: 16,
    backgroundColor: 'transparent',
  },
    button_scan: {
    backgroundColor: '#007BFF',
    paddingHorizontal: 15,
    height: 50,
    justifyContent: 'center',
  },
});