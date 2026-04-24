import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import RoundButton from './RoundButton';
import {moderateScale, scale} from 'react-native-size-matters';
import colors from '../Utils/Colors';

const NotificationIcon = ({count = 0, icon, onPress}) => {
  const displayCount = count > 99 ? '+99' : count.toString();

  return (
    <View style={styles.container}>
      <RoundButton
        customStyle={styles.marginLeft}
        icon={icon}
        onPress={onPress}
      />
      {count > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{displayCount}</Text>
        </View>
      )}
    </View>
  );
};

export default NotificationIcon;

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -8,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.red,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '700',
  },

  marginLeft: {
    marginLeft: scale(20),
  },
});
