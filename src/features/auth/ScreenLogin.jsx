import React, { useState } from 'react';
import { Text, View } from 'react-native';
import {
  CommonTitle,
  CustomButton,
  CustomTextInput,
} from '../../components';
import { Button } from '@rneui/themed';

const ScreenLogin = ({ navigation }) => {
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
          borderWidth: 2,
          borderColor: 'black',
          borderRadius: 12,
          padding: 20,
          backgroundColor: 'white',
        }}>
        <CommonTitle
          title="Login"
          textColor="aqua"
          fontSize={45}
        />

        <CustomTextInput
          placeholder="Enter your Email"
        />

        <CustomTextInput
          placeholder="Enter your Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

  <CustomButton
  backgroundColor="aqua"
  textColor="white"
  title="Login"
  onPress={() => navigation.replace('Drawer')}
/>

<Button
  title="Sign Up"
  color="aqua"
  onPress={() => navigation.navigate('Signup')}
/>
      </View>
    </View>
  );
};

export default ScreenLogin;