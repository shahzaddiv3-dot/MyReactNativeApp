import React, { useEffect } from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { IMAGES } from '../../assets/images';

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Image
        // source={require('../assets/images/PunchListLogo.png')}
        source={IMAGES.APP_ICON}
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'aqua',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 200, // adjust as needed
    height: 200,
  },
});