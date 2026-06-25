import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const SettingButton = ({
  title,
  onPress,
  iconName = 'keyboard-arrow-right',
}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Text style={styles.title}>{title}</Text>

      <Icon
        name={iconName}
        size={28}
        color="#888"
      />
    </TouchableOpacity>
  );
};

export default SettingButton;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 16,
    paddingHorizontal: 15,
    borderRadius: 12,
    marginVertical: 6,
    elevation: 2,
  },

  title: {
    fontSize: 16,
    fontWeight: '500',
    color: '#222',
  },
});