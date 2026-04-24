import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient';
import colors from '../Utils/Colors';
import { moderateScale, verticalScale } from 'react-native-size-matters';


const Button = (props) => {
    return (
        <View>
            <TouchableOpacity
                onPress={() => props.onPress()}
                disabled={props.disabled}
            >
                <LinearGradient
                    colors={props.disabled ?
                        [
                            colors.grayShades.shade_1,
                            colors.grayShades.shade_2,
                            colors.grayShades.shade_3,
                        ]
                        :
                        [
                            colors.buttonShades.shade_1,
                            colors.buttonShades.shade_2,
                            colors.buttonShades.shade_3,
                        ]
                    }
                    start={{ x: 0.1, y: 0.1 }}
                    end={{ x: 0.1, y: 1.1 }}
                    locations={[0, 0.5, 1]}
                    style={styles.signIn}>
                    <Text style={styles.signInTxt}>{props.title}</Text>
                </LinearGradient>
            </TouchableOpacity>
        </View>
    )
}

export default Button

const styles = StyleSheet.create({
    signIn: {
        width: '90%',
        paddingVertical: verticalScale(10),
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: moderateScale(8),
        alignSelf: 'center'
    },
    signInTxt: {
        fontSize: moderateScale(16),
        fontWeight: 'bold',
        color: colors.white
    },
})