import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import CommonTitle from '../../components/CommonTitle';
import CommonSubtitle from '../../components/CommonSubtitle';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const validateEmail = (email) => {
    return email.includes('@') && email.includes('.');
  };

  const handleLogin = () => {
    if (email === '' || password === '') {
      Alert.alert('غلطی ❌', 'Email اور Password دونوں لکھو');
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert('غلطی ❌', 'صحیح Email لکھو');
      return;
    }

    if (password.length < 6) {
      Alert.alert('غلطی ❌', 'Password کم از کم 6 حرف کا ہو');
      return;
    }

    Alert.alert('کامیاب ✅', `Welcome!\nEmail: ${email}`);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={80}
    >
      {/* <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      > */}
      <View style={styles.spacer} />

      <View style={styles.card}>
        <CommonTitle title={"Welcome Back"} 
        textColor='green'
        fontSize={45}
        />
        <Text style={styles.subtitle}>  Login </Text>
        {/* <CommonSubtitle title="Login" /> */}

        <TextInput
          style={styles.input}
          placeholder="Email "
          placeholderTextColor="#999"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Password "
            placeholderTextColor="#999"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Text style={styles.showText}>{showPassword ? '' : ''}</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.subtitle}>  Login </Text>
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login </Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.forgotText}>Password  Forgot</Text>
        </TouchableOpacity>
      </View>


      <View style={styles.spacer} />
      {/* </ScrollView> */}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex: 1, 
    backgroundColor: '#667eea'
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    minHeight: '100%'
  },
  spacer: {
    flex: 1  // 👈 یہ اوپر نیچے برابر سپیس دے گا، کارڈ بیچ میں آ جائے گا
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    width: '100%',
    maxWidth: 400,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 5 }
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 5,
    textAlign: 'center',
    color: '#333'
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    marginBottom: 15,
    borderRadius: 12,
    backgroundColor: '#f9f9f9',
    fontSize: 16,
    color: '#333'
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    backgroundColor: '#f9f9f9',
    marginBottom: 15,
    paddingRight: 15
  },
  passwordInput: {
    flex: 1,
    padding: 15,
    fontSize: 16,
    color: '#333'
  },
  showText: {
    color: '#667eea',
    fontWeight: 'bold',
    fontSize: 14
  },
  button: {
    backgroundColor: '#460bea',
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
    elevation: 3
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold'
  },
  forgotText: {
    color: '#667eea',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 14
  }
});