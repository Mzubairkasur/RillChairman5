import { Platform, StyleSheet, Text, View, useWindowDimensions } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import colors from '../Utils/Colors'
import CustomBottomSheet from './CustomBottomSheet'
import { Calendar, LocaleConfig } from 'react-native-calendars';
import moment from 'moment';

const DatePicker = (props) => {

    const { visible, onCrossPress, onPress, selectedDate } = props

    const [selected, setSelected] = useState(selectedDate)

    const actionSheetRef = useRef(null);
    const { width } = useWindowDimensions()

    useEffect(() => {
        if (visible) {
            actionSheetRef?.current?.showBottomSheet()
        } else {
            actionSheetRef?.current?.hideBottomSheet()
        }
    }, [visible])

    useEffect(() => {
        setSelected(selectedDate)
    }, [selectedDate])

    return (
        <CustomBottomSheet
            ref={actionSheetRef}
            customHeight={Platform.OS === 'android' ? '65%' : '55%'}
            onClose={() => onCrossPress()}
        >
            <View style={styles.container}>

                <Calendar
                    onDayPress={day => onPress(day)}
                    minDate={moment().format("YYYY-MM-DD")}
                    markedDates={{
                        [selected]: { selected: true, selectedColor: colors.primary }
                    }}
                    style={{ flex: 1, width: width }}
                />

            </View>

        </CustomBottomSheet>
    )
}

export default DatePicker

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
    },
})