import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const CommonToast = ({ title, backgroundColor }) => {
    return (
        <View style={[styles.container, { backgroundColor }]}>
            <Text style={styles.text}>{title}</Text>
        </View>
    );
};

export default CommonToast;

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 0,
        alignSelf: 'center',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 10,
        elevation: 5,
    },
    text: {
        color: '#fff',
        fontSize: 16,
    },
});