import { View, Text, TouchableOpacity, Alert, StyleSheet, Modal } from 'react-native'
import { TextInput } from 'react-native-paper';
import React, { useState } from 'react'
import { DatePicker } from 're-native-ui';
import AntDesign from '@expo/vector-icons/AntDesign';
import CameraScreen from './camera';

export default function Register() {

  const [name, setName] = useState('');
  const [marca, setMarca] = useState('');
  const [proveedor, setProveedor] = useState('');
  const [precio_venta, setPrecio_venta] = useState(0);
  const [precio_compra, setPrecio_compra] = useState(0);
  const [stock, setStock] = useState(0);
  const [barcode, setBarcode] = useState('');

  const [modalVisible, setModalVisible] = useState(false);
  const [cameraVisible, setCameraVisible] = useState(false);

  const [fecha_buy, setFecha_buy] = useState<Date | undefined>(undefined);
  const [fecha_cadu, setFecha_cadu] = useState<Date | undefined>(undefined);
  
  const onChangeBuy = (date: Date | undefined) => {
    if(!date){
      return;
    }
    const picked = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const todays = new Date();
    todays.setHours(0,0,0,0);
    picked.setHours(0,0,0,0);

    if(picked < todays){
      Alert.alert("Error", "La fecha no puede ser menor a la fecha actual");
      return;
    }
    setFecha_buy(picked);
  };

  const onChangeCadu = (date: Date | undefined) => {
    if(!date){
      return;
    }
    const picked = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const todays = new Date();
    todays.setHours(0,0,0,0);
    picked.setHours(0,0,0,0);

    if(picked < todays){
      Alert.alert("Error", "La fecha no puede ser menor a la fecha actual");
      return;
    }
    setFecha_cadu(picked);
  };

  const handleBarcodeScanned = (data: string) => {
    setBarcode(data);
    setCameraVisible(false);
  };

  return (
    <View>
      <Modal
        animationType="slide"
        transparent={false}
        visible={cameraVisible}
        onRequestClose={() => setCameraVisible(false)}>
        <CameraScreen onScanned={handleBarcodeScanned} onClose={() => setCameraVisible(false)} />
      </Modal>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert('Modal has been closed.');
          setModalVisible(!modalVisible);
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>La informacion se enviara</Text>
            <TouchableOpacity
              style={[styles.button_modal, styles.buttonClose]}
              onPress={() => setModalVisible(!modalVisible)}>
              <Text style={styles.textStyle}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button_modal, styles.buttonClose]}
              >
              <Text style={styles.textStyle}>Enviar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      
      <TextInput label="Name" value={name} onChangeText={(text) => setName(text)}/>
      <TextInput label="Marca" value={marca} onChangeText={(text) => setMarca(text)}/>
      <TextInput label="Proveedor" value={proveedor} onChangeText={(text) => setProveedor(text)}/>
      <TextInput label="Precio venta" keyboardType='numeric' value={precio_venta.toString()} onChangeText={(text) => setPrecio_venta(Number(text))}/>
      <TextInput label="Precio compra" keyboardType='numeric' value={precio_compra.toString()} onChangeText={(text) => setPrecio_compra(Number(text))}/>
      <TextInput label="Stock" keyboardType='numeric' value={stock.toString()} onChangeText={(text) => setStock(Number(text))}/>
      <DatePicker label='Fecha de compra' onChange={onChangeBuy} value={fecha_buy} minimumYear={2023} maximumYear={2030}/>
      <DatePicker label='Fecha de caducidad' onChange={onChangeCadu} value={fecha_cadu} minimumYear={2023} maximumYear={2030}/>
      <View style={styles.inputContainer}>
        <TextInput 
          placeholder="Codigo de barras" 
          style={styles.input}
          value={barcode}
          onChangeText={setBarcode}
        />
        <TouchableOpacity style={styles.button_scan} onPress={() => setCameraVisible(true)}>
          <AntDesign name="camera" size={24} color="white"/>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={[styles.button_modal, styles.buttonOpen]}
          onPress={() => setModalVisible(true)}>
        <Text>Register</Text>
      </TouchableOpacity>

    </View>
  )
}

const styles = StyleSheet.create({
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
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button_modal: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  buttonClose: {
    backgroundColor: '#2196F3',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
  },
});