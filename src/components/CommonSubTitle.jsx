import React from 'react';
import { Text, StyleSheet } from 'react-native';

const CommonSubtitle = ({ subtitle, style }) => {
  return <Text style={[styles.subtitle, style]}>{subtitle}</Text>;
};

export default CommonSubtitle;

const styles = StyleSheet.create({
  subtitle: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
    marginBottom: 30,
  },
});