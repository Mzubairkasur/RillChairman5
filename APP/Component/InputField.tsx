import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TextInputProps,
  TouchableOpacity,
} from 'react-native';
import React, {FC} from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import colors from '../Utils/Colors';

interface Props extends TextInputProps {
  heading: string;
  value: string;
  editable?: boolean;
  icon?: any;
  onIconPress?: () => void;
  customContainerStyle?: any;
}

const InputField: FC<Props> = ({
  heading,
  value,
  editable,
  icon,
  placeholder,
  onIconPress,
  customContainerStyle,
  ...restProps
}: Props) => {
  return (
    <View style={[styles.container, customContainerStyle]}>
      <Text style={styles.heading}>{heading}</Text>
      <View style={styles.inputContainer}>
        <TextInput
          value={value}
          editable={editable === false ? false : true}
          style={styles.input}
          placeholder={placeholder}
          {...restProps}
        />
        {editable === false ? (
          <FontAwesome
            name="lock"
            size={moderateScale(20)}
            color={colors.gray}
          />
        ) : icon ? (
          <TouchableOpacity onPress={() => onIconPress && onIconPress()}>
            {icon}
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

export default InputField;

const styles = StyleSheet.create({
  container: {
    marginVertical: verticalScale(10),
    borderBottomWidth: moderateScale(1),
    borderBottomColor: colors.white,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    // borderBottomWidth: moderateScale(1),
    // borderBottomColor: '#e1e3e8'
  },
  heading: {
    fontSize: moderateScale(12),
    fontWeight: '400',
    color: colors.gray,
  },
  input: {
    flex: 1,
    paddingVertical: verticalScale(10),
    paddingRight: scale(10),
    fontSize: moderateScale(14),
    fontWeight: 'bold',
    color: colors.black,
  },
});
