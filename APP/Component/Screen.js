import React from "react";
import { StatusBar, View, TouchableOpacity, Text, ImageBackground, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from "../Utils/Colors";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { useNavigation } from '@react-navigation/native';
import Images from "../Utils/Image";

const Screen = (props) => {

    const navigation = useNavigation();
    const insets = useSafeAreaInsets();

    return (
        <ImageBackground
            source={Images.Background}
            style={[styles.screen, props.customeStyle, {
                paddingTop: insets.top,
                // paddingBottom: insets.bottom,
                paddingLeft: insets.left,
                paddingRight: insets.right,
                backgroundColor: colors.primary
            }]}
            resizeMode='cover'
        // imageStyle={{ transform: [{ rotate: '180deg' }] }}
        >
            <StatusBar
                animated={true}
                backgroundColor={colors.transparent}
                translucent={true}
                barStyle={'light-content'}
            />

            {props.header ?

                <View style={styles.header}>

                    {props.header}

                </View>

                :

                <View
                    style={[
                        styles.header, {
                            justifyContent: props.backArrow == true ? 'flex-start' : 'center',
                        }
                    ]}
                >

                    {props.backArrow == true &&

                        <TouchableOpacity
                            onPress={() => {
                                if (props.onPress) {
                                    props.onPress()
                                } else {
                                    navigation.goBack()
                                }
                            }}
                        >

                            <Ionicons name="chevron-back-outline" size={moderateScale(30)} color={colors.black} />

                        </TouchableOpacity>

                    }

                    <Text
                        style={[
                            styles.heading, {
                                marginLeft: props.backArrow == true ? scale(15) : 0,
                                textAlign: props.backArrow == true ? 'left' : 'center'
                            }
                        ]}
                        numberOfLines={2}
                    >

                        {props.title}

                    </Text>

                    {props.button && props.button}

                </View>

            }

            {props.children}

        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
    },

    header: {
        width: '100%',
        height: verticalScale(60),
        // marginTop: StatusBar.currentHeight,
        flexDirection: 'row',
        paddingHorizontal: scale(12),
        alignItems: 'center',
    },

    heading: {
        flex: 1,
        color: colors.black,
        fontSize: moderateScale(20),
        fontWeight: '700',
    },

});

export default Screen;