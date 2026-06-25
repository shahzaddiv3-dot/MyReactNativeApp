import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const CustomHeader = ({
  title, 
  image,
  textColor = '#333',
  fontSize = 32,
  imageSize = 100,
  style,
}) => {
  return (
    <View style={styles.container}>
      {image && (
        <Image
          source={image}
          style={{
            width: imageSize,
            height: imageSize,
            marginBottom: 15,
          }}
          resizeMode="contain"
        />
      )}

      <Text
        style={[
          styles.title,
          {
            color: textColor,
            fontSize,
          },
          style,
        ]}
      >
        {title}
      </Text>
    </View>
  );
};

export default CustomHeader;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  title: {
    fontWeight: 'bold',
    textAlign: 'center',
  },
});