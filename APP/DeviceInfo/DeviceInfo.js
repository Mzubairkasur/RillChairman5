import DeviceInfo from 'react-native-device-info';

export const getSimpleDeviceInfo = async () => {
    return {
        brand: DeviceInfo?.getBrand() || 'Unknown',
        model: DeviceInfo?.getModel() || 'Unknown',
        system: DeviceInfo?.getSystemName() || 'Unknown',
        systemVersion: DeviceInfo?.getSystemVersion() || 'Unknown',
        appVersion: DeviceInfo?.getVersion() || 'Unknown',
        buildNumber: DeviceInfo?.getBuildNumber() || 'Unknown',
        deviceName: await DeviceInfo?.getDeviceName() || 'Unknown',
    };
};
