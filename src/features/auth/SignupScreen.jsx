import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import {
  CommonTitle,
  CustomButton,
  CustomTextInput,
} from '../../components';

const SignupScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'aqua',
      }}>
      <View
        style={{
          width: '90%',
          backgroundColor: 'white',
          borderWidth: 2,
          borderColor: 'black',
          borderRadius: 12,
          padding: 20,
        }}>
        <CommonTitle
          title="Sign Up"
          textColor="aqua"
          fontSize={40}


        />

        <CustomTextInput
          placeholder="Enter your Name"
          value={name}
          onChangeText={setName}
        />

        <CustomTextInput
          placeholder="Enter your Email"
          value={email}
          onChangeText={setEmail}
        />

        <CustomTextInput
          placeholder="Enter your Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <CustomButton

          title="Creat Profile"
          backgroundColor="aqua"
          onPress={() => navigation.navigate('CreateProfile')}
        />
        <CustomButton
          title="Forgot Password"
          backgroundColor="aqua"
          textColor='white'
          onPress={() => navigation.navigate('Forgot')}
        />
        <TouchableOpacity
          onPress={() => navigation.navigate('Login')}
          style={{ marginTop: 20 }}>
          <Text
            style={{
              textAlign: 'center',
              color: 'blue',
              fontSize: 16,
            }}>
            Already have an account? Login
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SignupScreen;