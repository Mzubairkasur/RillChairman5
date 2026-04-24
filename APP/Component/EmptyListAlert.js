import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Images from '../Utils/Image'
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import colors from '../Utils/Colors';


const EmptyListAlert = (props) => {

    const { customContainerStyle, customImageStyle, showImage = true, message } = props

    return (
        <View style={[styles.container, customContainerStyle]}>

            {showImage ?

                <Image
                    source={Images.NoDataFound}
                    resizeMode='contain'
                    style={[styles.backgroundImg, customImageStyle]}
                />

                :

                null

            }

            {message ?

                <Text style={styles.message}>{message}</Text>

                :

                <Text style={styles.message}>No data available.</Text>

            }
        </View>
    )
}

export default EmptyListAlert

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    backgroundImg: {
        width: moderateScale(200),
        height: moderateScale(200),
        marginBottom: verticalScale(20),
    },
    message: {
        fontSize: moderateScale(14),
        fontWeight: '400',
        color: colors.gray,
        textAlign: 'center',
        width: '70%',
    }
})