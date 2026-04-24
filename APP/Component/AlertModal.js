import {Platform, StyleSheet, Text, View} from 'react-native';
import React, {useRef, useEffect} from 'react';
import Button from './Button';
import * as Animatable from 'react-native-animatable';
import Images from '../Utils/Image';
import {moderateScale, verticalScale, scale} from 'react-native-size-matters';
import CustomBottomSheet from './CustomBottomSheet';
import colors from '../Utils/Colors';

const AlertModal = props => {
  const {visible, message, btnTitle, onCrossPress, onPress} = props;

  const actionSheetRef = useRef(null);

  useEffect(() => {
    if (visible) {
      actionSheetRef?.current?.showBottomSheet();
    } else {
      actionSheetRef?.current?.hideBottomSheet();
    }
  }, [visible]);

  return (
    <CustomBottomSheet
      ref={actionSheetRef}
      onClose={() => onCrossPress()}
      customHeight={Platform.OS === 'android' ? '65%' : '55%'}>
      <View style={styles.container}>
        <Animatable.Image
          animation="pulse"
          easing="ease-out"
          iterationCount="infinite"
          source={Images.Alert}
          resizeMode="contain"
          style={styles.img}
        />

        <Text style={styles.title}>Alert</Text>

        <Text style={[styles.title, styles.txtAddition]}>{message}</Text>

        <View style={styles.btnContainer}>
          <Button title={btnTitle} onPress={() => onPress()} />
        </View>
      </View>
    </CustomBottomSheet>
  );
};

export default AlertModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  img: {
    width: scale(160),
    height: scale(160),
  },
  title: {
    fontSize: moderateScale(18),
    fontWeight: '700',
    color: colors.black,
    textAlign: 'center',
    marginVertical: verticalScale(10),
  },
  btnContainer: {
    width: '100%',
    marginTop: verticalScale(20),
  },
  txtAddition: {
    paddingHorizontal: scale(20),
    fontSize: moderateScale(14),
    fontWeight: '400',
  },
});
