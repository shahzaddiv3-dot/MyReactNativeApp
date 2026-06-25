import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import {
    ProfilePic,
    CustomTextInput,
    CustomButton,
    CommonToast,
} from '../../components';
import { launchImageLibrary } from 'react-native-image-picker';
import { useNavigation } from '@react-navigation/native';

const CreateProfile = () => {
    const [imageUri, setImageUri] = useState(null);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showToast, setShowToast] = useState(false);
    const [toastTitle, setToastTitle] = useState('');
    const navigation = useNavigation();

    const openGallery = () => {
        launchImageLibrary(
            {
                mediaType: 'photo',
                quality: 1,
            },
            response => {
                if (response.didCancel) return;

                if (response.assets && response.assets.length > 0) {
                    setImageUri(response.assets[0].uri);
                }
            },
        );
    };

    const handleContinue = () => {
        if (!email || !password) {
            setToastTitle('Please complete all required fields');
        } else {
            setToastTitle('Profile Created Successfully');
        }

        setShowToast(true);

        setTimeout(() => {
            setShowToast(false);
        }, 2000);
    };

    return (
        <View style={styles.container}>
            <ProfilePic
                imageUri={imageUri}
                size={120}
                onPress={openGallery}
            />

            <TouchableOpacity onPress={openGallery}>
                <Text style={styles.text}>
                    Take Photo from Gallery
                </Text>
            </TouchableOpacity>

            <View style={styles.inputContainer}>
                <CustomTextInput
                    placeholder="Enter Email"
                    value={email}
                    onChangeText={setEmail}
                />

                <CustomTextInput
                    placeholder="Enter Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <CustomButton
                    title="Continue"
                    backgroundColor="aqua"
                    onPress={() => navigation.replace('Drawer')}
                />

            </View>

            {showToast && (
                <CommonToast
                    title={toastTitle}
                    backgroundColor="#4CAF50"
                    onPress={() => navigation.navigate('BottomTabs')}
                />
            )}
        </View>
    );
};

export default CreateProfile;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        marginTop: 20,
    },
    text: {
        color: 'blue',
        marginTop: 15,
        fontSize: 16,
    },
    inputContainer: {
        width: '90%',
        marginTop: 30,
    },
});