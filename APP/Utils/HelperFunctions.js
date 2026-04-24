import { StatusBar } from 'react-native'
import { showMessage } from "react-native-flash-message";
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export const avatarGetter = (url) => {
    return /\.(jpg|jpeg|png|webp|avif|gif|svg)$/.test(url);
}

export const showSuccess = (message) => {
    showMessage({
        message: message,
        titleStyle: { lineHeight: hp('2%'), fontSize: moderateScale(14) },
        type: 'success',
        duration: 5000,
        statusBarHeight: StatusBar.currentHeight,
    })
}

export const showWarning = (message) => {
    showMessage({
        message: message,
        titleStyle: { lineHeight: hp('2%'), fontSize: moderateScale(14) },
        type: 'warning',
        duration: 5000,
        statusBarHeight: StatusBar.currentHeight,
    })
}

export const showError = (message) => {
    showMessage({
        message: message,
        titleStyle: { lineHeight: hp('2%'), fontSize: moderateScale(14) },
        type: 'error',
        duration: 5000,
        statusBarHeight: StatusBar.currentHeight,
    })
}