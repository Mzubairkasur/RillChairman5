import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import colors, { lightColorsArray } from '../Utils/Colors';

const Card = (props) => {
    return (
        <View style={[styles.card, props.customStyle]}>
            {props.children}
        </View>
    )
}

export default Card

const styles = StyleSheet.create({
    card: {
        width: '90%',
        borderRadius: moderateScale(20),
        alignSelf: "center",
        paddingHorizontal: scale(15),
        paddingVertical: verticalScale(10),
        marginBottom: verticalScale(10),
        backgroundColor: lightColorsArray[Math.floor(Math.random() * lightColorsArray.length)],
    },
})