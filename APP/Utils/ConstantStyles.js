import { Platform, StyleSheet } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import colors from './Colors';

export const ConstantStyles = StyleSheet.create({
    mainView: {
        flex: 1,
        width: '100%',
        height: '100%',
        backgroundColor: colors.white,
        borderTopLeftRadius: moderateScale(25),
        borderTopRightRadius: moderateScale(25),
    }
})