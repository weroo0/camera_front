import React, { useState } from 'react';
import { StyleSheet, Text, View, Button, TouchableOpacity } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { AntDesign } from '@expo/vector-icons';

interface CameraScreenProps {
  onScanned: (data: string) => void;
  onClose: () => void;
}

export default function CameraScreen({ onScanned, onClose }: CameraScreenProps) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: 'center' }}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
        <Button onPress={onClose} title="Cancel" />
      </View>
    );
  }

  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
    if (scanned) return;
    setScanned(true);
    onScanned(data);
    // Optional: automatically close or let user scan again? 
    // Usually for a field input, we want to close after one scan.
    // But let's leave it to the parent or just close it.
    // The parent will likely close the modal, which unmounts this, so setScanned(true) prevents double triggers.
  };

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ["qr", "ean13", "ean8", "upc_e", "upc_a", "code39", "code128", "itf14", "codabar", "pdf417", "aztec", "datamatrix"],
        }}
      >
        <View style={styles.overlay}>
           <TouchableOpacity style={styles.closeButton} onPress={onClose}>
             <AntDesign name="closecircle" size={40} color="white" />
           </TouchableOpacity>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'transparent',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 20,
  },
  closeButton: {
    marginTop: 40,
  }
});