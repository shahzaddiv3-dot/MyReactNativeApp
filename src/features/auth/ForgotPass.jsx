import React, { useState } from 'react';
import { View, Text, Alert } from 'react-native';
import {
  CommonTitle,
  CustomButton,
  CustomTextInput,
} from '../../components';

const ForgotScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');

  const handleResetPassword = () => {
    if (!email) {
      Alert.alert('Error', 'Please enter your email');
      return;
    }

    Alert.alert(
      'Success',
      'Password reset link has been sent to your email.'
    );
  };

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
          title="Forgot Password"
          textColor="aqua"
          fontSize={35}
        />

        <Text
          style={{
            textAlign: 'center',
            marginVertical: 15,
            color: 'gray',
          }}>
          Enter your email to reset your password
        </Text>

        <CustomTextInput
          placeholder="Enter your Email"
          value={email}
          onChangeText={setEmail}
        />

        <CustomButton
          title="Send Reset Link"
          backgroundColor="aqua"
          onPress={handleResetPassword}
        />

        <Text
          onPress={() => navigation.goBack()}
          style={{
            textAlign: 'center',
            color: 'blue',
            marginTop: 20,
            fontSize: 16,
          }}>
          Back to Sign Up
        </Text>
      </View>
    </View>
  );
};

export default ForgotScreen;