import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import colors from '../Utils/Colors'
import { moderateScale } from 'react-native-size-matters'
import LinearGradient from 'react-native-linear-gradient'

const RoundButton = (props) => {

    const { icon, onPress, customStyle } = props

    return (
        <TouchableOpacity onPress={() => onPress()}>
            <LinearGradient
                colors={[
                    `${colors.secondry}`,
                    `${colors.secondry}`,
                    `${colors.secondry}`,
                ]}
                style={[styles.roundBtn, customStyle]}
            >
                {icon}
            </LinearGradient>
        </TouchableOpacity>
    )
}

export default RoundButton

const styles = StyleSheet.create({
    roundBtn: {
        width: moderateScale(35),
        height: moderateScale(35),
        borderRadius: Math.round(moderateScale(35)) / 2,
        alignItems: 'center',
        justifyContent: 'center'
    },
})