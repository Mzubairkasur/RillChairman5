import {StyleSheet, View, TouchableOpacity} from 'react-native';
import React, {
  useRef,
  forwardRef,
  useImperativeHandle,
  useState,
  useEffect,
} from 'react';
import {scale, verticalScale, moderateScale} from 'react-native-size-matters';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import ActionSheet from 'react-native-actions-sheet';
import colors, {colorsRGBA} from '../Utils/Colors';

const CustomBottomSheet = forwardRef((props, ref) => {
  const {
    customHeight,
    showCrossButton = true,
    children,
    enableTouchOutsideToClose,
    onClose,
  } = props;

  const [closeSheet, setCloseSheet] = useState(true);

  const actionSheetRef = useRef(null);

  useEffect(() => {
    setCloseSheet(enableTouchOutsideToClose);
  }, [enableTouchOutsideToClose]);

  useImperativeHandle(ref, () => ({
    showBottomSheet,
    hideBottomSheet,
  }));

  const showBottomSheet = () => {
    actionSheetRef.current?.show();
  };

  const hideBottomSheet = () => {
    actionSheetRef.current.hide();
    if (onClose) {
      onClose();
    }
  };

  return (
    <ActionSheet
      ref={actionSheetRef}
      containerStyle={{height: customHeight ? customHeight : '55%'}}
      closeOnTouchBackdrop={closeSheet}
      onClose={() => {
        if (onClose) {
          onClose();
        }
      }}>
      <View style={styles.container}>
        {showCrossButton ? (
          <TouchableOpacity
            style={styles.crossBtn}
            onPress={() => hideBottomSheet()}>
            <EvilIcons
              name="close"
              size={moderateScale(27)}
              color={colors.black}
            />
          </TouchableOpacity>
        ) : null}

        {children}
      </View>
    </ActionSheet>
  );
});

export default CustomBottomSheet;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: scale(10),
  },
  crossBtn: {
    width: scale(30),
    height: scale(30),
    borderRadius: Math.round(scale(30)) / 2,
    backgroundColor: colorsRGBA.black07,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
    marginVertical: verticalScale(10),
    marginRight: scale(5),
  },
});
