import {
  Animated,
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
  Image,
} from 'react-native';
import React, {useRef, useState, useEffect} from 'react';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import colors from '../Utils/Colors';

const {width} = Dimensions.get('window');

const AnimatedButtonScreen = props => {
  const {buttons, child, onPress} = props;

  const scrollViewRef = useRef();
  const scrollX = useRef(new Animated.Value(0)).current;

  const onCLick = i => {
    scrollViewRef.current.scrollTo({x: i * width});
    onPress(i);
  };

  return (
    <View style={{flex: 1}}>
      <ButtonContainer buttons={buttons} onClick={onCLick} scrollX={scrollX} />

      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        scrollEnabled={false}
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{nativeEvent: {contentOffset: {x: scrollX}}}],
          {useNativeDriver: false},
        )}
        style={{marginTop: verticalScale(20)}}>
        {buttons.map(x => (
          <View style={[styles.pagingView]} key={x}>
            {child}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default AnimatedButtonScreen;

function ButtonContainer({buttons, onClick, scrollX}) {
  const [btnContainerWidth, setWidth] = useState(0);

  const btnWidth = btnContainerWidth / buttons.length;
  const translateX = scrollX.interpolate({
    inputRange: [0, width],
    outputRange: [0, btnWidth],
  });
  const translateXOpposit = scrollX.interpolate({
    inputRange: [0, width],
    outputRange: [0, -btnWidth],
  });

  return (
    <View
      style={styles.btnContainer}
      onLayout={e => setWidth(e.nativeEvent.layout.width)}>
      {buttons.map((btn, i) => (
        <TouchableOpacity
          key={btn}
          style={styles.btn}
          onPress={() => onClick(i)}>
          <Text style={styles.boldText}>{btn}</Text>
        </TouchableOpacity>
      ))}

      <Animated.View
        style={[
          styles.animatedBtnContainer,
          {
            width: btnWidth,
            transform: [{translateX}],
          },
        ]}>
        {buttons.map(btn => (
          <Animated.View
            key={btn}
            style={[
              styles.animatedBtn,
              {
                width: btnWidth,
                transform: [{translateX: translateXOpposit}],
              },
            ]}>
            <Text style={[styles.boldText, {color: colors.white}]}>{btn}</Text>
          </Animated.View>
        ))}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  btnContainer: {
    width: '90%',
    alignSelf: 'center',
    height: verticalScale(30),
    flexDirection: 'row',
    marginTop: verticalScale(20),
    borderRadius: moderateScale(20),
    borderWidth: moderateScale(1),
    borderColor: colors.lightGray,
  },
  btn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: verticalScale(5),
  },
  animatedBtnContainer: {
    flexDirection: 'row',
    position: 'absolute',
    overflow: 'hidden',
    borderRadius: moderateScale(20),
    height: verticalScale(31),
    top: verticalScale(-1),
    left: verticalScale(-1),
    right: verticalScale(-1),
    backgroundColor: colors.primary,
  },
  animatedBtn: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  pagingView: {
    width: width,
    height: '100%',
  },
  boldText: {
    fontSize: moderateScale(14),
    fontWeight: '700',
    color: colors.black,
  },
});
