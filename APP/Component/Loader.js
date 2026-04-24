import { StyleSheet, Text, View, Animated, Easing, ActivityIndicator } from 'react-native'
import React, { useEffect, useRef } from 'react'
import LottieView from "lottie-react-native";
import colors from '../Utils/Colors';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { Animations } from '../Utils/Animations';
import LoaderKit from 'react-native-loader-kit'



const Loader = (props) => {

    return (
        <>

            {props.visible &&

                <View
                    style={[
                        styles.container,
                        props?.customStyle,
                        {
                            borderTopLeftRadius: props?.roundEdges == false ? 0 : moderateScale(25),
                            borderTopRightRadius: props?.roundEdges == false ? 0 : moderateScale(25),
                        }
                    ]}
                >

                    {/* <LottieView
                        source={Animations.loader}
                        autoPlay
                        loop
                    /> */}

                    <LoaderKit
                        style={{ width: moderateScale(50), height: moderateScale(50) }}
                        name={'BallSpinFadeLoader'} // Optional: see list of animations below
                        size={moderateScale(50)} // Required on iOS
                        color={colors.primary} // Optional: color can be: 'red', 'green',... or '#ddd', '#ffffff',...
                    />

                </View>

            }

        </>
    )
}

export default Loader

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.modalBackdrop,
    },
})