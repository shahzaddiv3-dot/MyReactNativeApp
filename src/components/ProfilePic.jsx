import React from 'react';
import { Image, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { IMAGES } from '../assets/images';

const ProfilePic = ({
  imageUri,
  size = 120,
  onPress,
}) => {
  return (
    <TouchableOpacity onPress={onPress}>
      {/* <Image
        source={
          imageUri
            ? { uri: imageUri }
            : require('../assets/images/account.png')
        } */}
  <Image
  source={
    imageUri
      ? { uri: imageUri }
      : IMAGES.ACCOUNT_ICON
  }
  style={[
    styles.image,
    {
      width: size,
      height: size,
      borderRadius: size / 2,
    },
  ]}
/>
    </TouchableOpacity>
  
  );
};

export default ProfilePic;

const styles = StyleSheet.create({
  image: {
    backgroundColor: '#E5E7EB',
  },
});