import React from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';


export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>Hello Ali 👋</Text>

      <Image
        source={{
          uri: 'https://i.pravatar.cc/300?img=12',
        }}
        style={styles.profileImage}
      />
 <View style={styles.infoCard}>
  <Text style={styles.role}>Frontend Developer</Text>

  <Text style={styles.bio}>
    📱 React Native Developer{"\n"}
    🚀 Passionate about Mobile App Development{"\n"}
    💡 Building Clean & User-Friendly Apps
  </Text>
</View>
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

  greeting: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 40,
    textAlign:'center',
    alignItems:'center',
    justifyContent:'center'
  },

  profileImage: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 4,
    borderColor: '#fff',
  },
  infoCard: {
  width: '90%',
  backgroundColor: '#fff',
  borderRadius: 15,
  borderWidth: 1,
  borderColor: '#E0E0E0',
  padding: 20,
  marginTop: 25,
  alignItems: 'center',
  elevation: 4,
},

role: {
  fontSize: 22,
  fontWeight: 'bold',
  color: '#4CAF50',
  marginBottom: 15,
},

bio: {
  fontSize: 15,
  color: '#555',
  textAlign: 'center',
  lineHeight: 26,
},
});