import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
export default function ProfileScreen() {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: 'https://i.pravatar.cc/300?img=12',
        }}
        style={styles.profileImage}
      />

      <Text style={styles.name}>Ali Khan</Text>
      <Text style={styles.email}>alikhan@gmail.com</Text>
 <TouchableOpacity
  style={styles.button}
  onPress={() => navigation.navigate('CreateProfile')}>
  
  <Text style={styles.buttonText}>Edit Profile</Text>

  <Icon
    name="keyboard-arrow-right"
    size={28}
    color="black"
  />
</TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FB',
    alignItems: 'center',
    paddingTop: 80,
  },

  profileImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
  },

  name: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 20,
  },

  email: {
    fontSize: 16,
    color: '#777',
    marginTop: 8,
  },

  button: {
  backgroundColor: 'white',
  width: '90%',
  height: 55,
  borderRadius: 12,
  marginTop: 40,

  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingHorizontal: 20,
  
},
});