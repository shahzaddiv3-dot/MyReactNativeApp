import React from 'react';
import { View } from 'react-native';
import { CustomButton, CustomTextInput } from '../../../components';

const LoginScreen = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 20,
        backgroundColor: '#fff',
      alignContent:'center',
       
        
      }}
    >
      <CustomTextInput
        placeholder="Email"
        value=""
        onChangeText={() => {}}
        keyboardType="email-address"
      />

      <CustomTextInput
        placeholder="Password"
        value=""
        onChangeText={() => {}}
        secureTextEntry
      />

      <View style={{   }}>
        <CustomButton
          title="Login"
          onPress={() => {}}
        />
      </View>
    </View>
  );
};

export default LoginScreen;