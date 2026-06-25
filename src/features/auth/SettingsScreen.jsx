import React from 'react';
import {View, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {SettingButton} from '../../components';

export default function SettingsScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <SettingButton
        title="Update Name"
        onPress={() => navigation.navigate('UpdateName')}
      />

      <SettingButton
        title="Forgot Password"
        onPress={() => navigation.navigate('Forgot')}
      />

      <SettingButton
        title="Change Password"
        onPress={() => navigation.navigate('UpdatePassword')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f4f9',
    padding: 20,
    marginTop: 15,
  },
});