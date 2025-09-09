import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  StatusBar,
  TextInput,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import batmanLogo from './assets/bat-logo.png';

export default function App() {
  const [isFormVisible, setFormVisible] = useState(false);
  
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [observation, setObservation] = useState('');

  const handleShowForm = () => {
    setFormVisible(true);
  };

  const handleSubmit = () => {
    console.log({
      name,
      phone,
      location,
      observation,
    });
    alert('Sinal enviado com sucesso!');
    setFormVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0D0D0D" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}>
        {!isFormVisible ? (
          <View style={styles.signalContainer}>
            <Text style={styles.title}>BAT SINAL</Text>
            <Image
              source={batmanLogo}
              style={styles.logo}
              resizeMode="contain"
            />
            <TouchableOpacity style={styles.button} onPress={handleShowForm}>
              <Text style={styles.buttonText}>Pedir ajuda</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.formContainer}>
            <Text style={styles.title}>Pedir Ajuda</Text>
            <TextInput
              style={styles.input}
              placeholder="Seu Nome"
              placeholderTextColor="#888"
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={styles.input}
              placeholder="Telefone para Contato"
              placeholderTextColor="#888"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />
            <TextInput
              style={styles.input}
              placeholder="Localização Atual (Ex: Rua, Bairro)"
              placeholderTextColor="#888"
              value={location}
              onChangeText={setLocation}
            />
            <TextInput
              style={[styles.input, styles.multilineInput]}
              placeholder="Observação (Descreva a emergência)"
              placeholderTextColor="#888"
              multiline
              numberOfLines={4}
              value={observation}
              onChangeText={setObservation}
            />
            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
              <Text style={styles.buttonText}>Socorrooooooooooooooo!</Text>
            </TouchableOpacity>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D',
  },
  // Estilos da Tela 1
  signalContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  // Estilos da Tela 2
  formContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    color: '#F2B705',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  logo: {
    width: 250,
    height: 250,
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#F2B705',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#BF8F04',
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#0D0D0D',
    fontSize: 16,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#333',
    color: '#FFF',
    width: '100%',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#555',
  },
  multilineInput: {
    textAlignVertical: 'top',
    height: 120,
  },
});

