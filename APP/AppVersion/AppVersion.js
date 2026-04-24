import React, { useState, useEffect } from 'react'
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Modal,
    Linking,
    Platform,
} from 'react-native'
import DeviceInfo from 'react-native-device-info'
import axios from "axios";
import { AppState } from 'react-native'
import { api } from '../Utils/Api'
import colors from '../Utils/Colors';

const API_BASE_URL = api.getAppVersion


function AppVersion() {
    const [isAppUpdateModalVisible, setIsAppUpdateModalVisible] = useState(false)
    const [isMandatoryUpdate, setIsMandatoryUpdate] = useState(false)

    const storeLink =
        Platform.OS === 'android'
            ? 'https://play.google.com/store/apps/details?id=com.alaska.rills'
            : 'https://play.google.com/store/apps/details?id=com.alaska.rills'


    // ✅ Fetch bank lists
    const getAppVersion = async () => {
        try {
            const response = await axios.post(API_BASE_URL);
            return response?.data?.appver; // your backend returns accounts here

        } catch (error) {
            console.error("Error fetching app version:", error.response?.data || error.message);
            throw error;
        }
    };


    const checkAppVersion = async () => {
        try {
            const appVersionInfo = await getAppVersion(); // call API
            const latestVersion =
                Platform.OS === 'android'
                    ? appVersionInfo.android
                    : appVersionInfo.ios

            const currentVersion = DeviceInfo.getVersion() // e.g. "1.0.0"

            if (currentVersion < latestVersion) {
                setIsMandatoryUpdate(appVersionInfo.isRequired == "0" ? false : true)
                setIsAppUpdateModalVisible(true)
            } else {
                setIsMandatoryUpdate(false)
                setIsAppUpdateModalVisible(false)
            }
        } catch (err) {
            console.error("Version check failed:", err)
        }
    }
    useEffect(() => {
        const subscription = AppState.addEventListener('change', (nextAppState) => {
            if (nextAppState === 'active') {
                checkAppVersion() // re-run version check when app comes back
            }
        })
        return () => subscription.remove()
    }, [])


    useEffect(() => {


        checkAppVersion()
    }, [])


    const openStorePage = async () => {
        try {
            const supported = await Linking.canOpenURL(storeLink)
            if (supported) {
                await Linking.openURL(storeLink)
            } else {
                console.log(`Can't open store link: ${storeLink}`)
            }
        } catch (error) {
            console.log('Error opening store link:', error)
        }
    }

    const closeUpdateModal = () => {
        if (!isMandatoryUpdate) {
            setIsAppUpdateModalVisible(false)
        }
    }

    return (
        <Modal
            visible={isAppUpdateModalVisible}
            transparent
            animationType="slide"
            onRequestClose={closeUpdateModal}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContainer}>
                    <Text style={styles.modalTitle}>
                        🚀 Update Available 🚀
                    </Text>
                    <Text style={styles.modalMessage}>
                        {isMandatoryUpdate ?
                            "Your current app version is outdated. Update now to continue using the app and enjoy the latest features." :
                            "A new version of the app is available! Update now to enjoy the latest features and improvements."
                        }
                    </Text>
                    <View style={styles.buttonContainer}>
                        <TouchableOpacity
                            style={styles.updateButton}
                            onPress={openStorePage}
                        >
                            <Text style={styles.buttonText}>Update Now</Text>
                        </TouchableOpacity>
                        {!isMandatoryUpdate && (
                            <TouchableOpacity
                                style={styles.dismissButton}
                                onPress={closeUpdateModal}
                            >
                                <Text style={styles.buttonText}>
                                    Later
                                </Text>
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.7)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContainer: {
        width: '85%',
        backgroundColor: '#ffffff',
        borderRadius: 15,
        padding: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modalTitle: {
        fontSize: 22,
        color: '#333',
        marginBottom: 15,
        textAlign: 'center',
        textTransform: 'capitalize',
        fontWeight: 'bold',
    },
    modalMessage: {
        fontSize: 16,
        color: colors.black,
        textAlign: 'center',
        marginBottom: 25,
        lineHeight: 24,
        fontWeight: 'bold',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    updateButton: {
        flex: 1,
        backgroundColor: colors.primary,
        padding: 12,
        borderRadius: 8,
        marginRight: 10,
        alignItems: 'center',
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 5,
        elevation: 5,
    },
    dismissButton: {
        flex: 1,
        backgroundColor: colors.gray,
        padding: 12,
        borderRadius: 8,
        marginLeft: 10,
        alignItems: 'center',
        shadowColor: colors.gray,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 5,
        elevation: 5,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
})

export default AppVersion
