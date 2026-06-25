import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';

const MainScreen = ({ navigation }) => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <TouchableOpacity
        style={{
          backgroundColor: 'aqua',
          padding: 15,
          borderRadius: 10,
        }}
        onPress={() => navigation.navigate('Login')}>
        <Text
          style={{
            color: 'white',
            fontSize: 18,
            fontWeight: 'bold',
          }}>
          Go To Login
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default MainScreen;