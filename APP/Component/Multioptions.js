import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useRef } from 'react'
import CustomBottomSheet from './CustomBottomSheet';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
import colors from '../Utils/Colors';

const Multioptions = (props) => {

    const { visible, onCrossPress, onPress, options } = props

    const actionSheetRef = useRef(null);

    useEffect(() => {
        if (visible) {
            actionSheetRef?.current?.showBottomSheet()
        } else {
            actionSheetRef?.current?.hideBottomSheet()
        }
    }, [visible])

    const sheetHeight = () => {
        const height = options.length * 15
        if (height <= 60) {
            return height.toString() + '%'
        } else {
            return '60%'
        }
    }

    return (
        <CustomBottomSheet
            ref={actionSheetRef}
            customHeight={sheetHeight()}
            onClose={() => onCrossPress()}
        >
            <View>

                <FlatList
                    data={options}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={({ item, index }) => (
                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={() => onPress(index)}
                        >
                            {item.icon}

                            <Text style={styles.actionButtonText}>{item.label}</Text>
                        </TouchableOpacity>
                    )}
                />


            </View>

        </CustomBottomSheet>
    )
}

export default Multioptions

const styles = StyleSheet.create({
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        height: verticalScale(40),
        borderBottomWidth: moderateScale(1),
        borderBottomColor: colors.lightGray,
        marginBottom: verticalScale(10),
        paddingHorizontal: scale(10)
    },
    actionButtonText: {
        fontSize: moderateScale(14),
        fontWeight: '700',
        color: colors.black,
        marginLeft: scale(20)
    }
})