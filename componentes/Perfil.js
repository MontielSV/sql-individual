import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  ScrollView
} from 'react-native';

import { auth, db } from '../firebase/firebaseConfig';

import {
  doc,
  getDoc,
  updateDoc
} from 'firebase/firestore';

export default function Perfil() {

  const [nombre, setNombre] = useState('');

  const [fecha, setFecha] = useState('');

  const [telefono, setTelefono] = useState('');

  const [cargando, setCargando] = useState(true);

  const uid = auth.currentUser?.uid;

  useEffect(() => {

    if (!uid) return;

    const obtenerDatos = async () => {

      try {

        const docRef = doc(db, 'usuarios', uid);

        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {

          const data = docSnap.data();

          setNombre(data.nombre || '');

          setFecha(data.fecha || '');

          setTelefono(data.telefono || '');

        }

        setCargando(false);

      } catch (error) {

        console.log(error);

      }

    };

    obtenerDatos();

  }, []);

  const actualizarDatos = async () => {

    try {

      const docRef = doc(db, 'usuarios', uid);

      await updateDoc(docRef, {

        nombre,
        fecha,
        telefono

      });

      Alert.alert(
        'Éxito',
        'Datos actualizados correctamente'
      );

    } catch (error) {

      console.log(error);

      Alert.alert(
        'Error',
        'No se pudieron actualizar los datos'
      );

    }

  };

  if (cargando) {

    return (

      <View style={styles.center}>

        <Text>Cargando...</Text>

      </View>

    );

  }

  return (

    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>
        👤 Perfil del Usuario
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={styles.input}
        placeholder="Fecha de nacimiento"
        value={fecha}
        onChangeText={setFecha}
      />

      <TextInput
        style={styles.input}
        placeholder="Teléfono"
        value={telefono}
        onChangeText={setTelefono}
        keyboardType="phone-pad"
      />

      <Button
        title="Guardar Cambios"
        onPress={actualizarDatos}
      />

    </ScrollView>

  );

}

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    marginBottom: 20,
    borderRadius: 10,
  },

});