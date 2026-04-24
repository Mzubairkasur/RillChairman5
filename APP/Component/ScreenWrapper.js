import React from 'react';
import {View} from 'react-native';
import useCheckStatus from '../Hooks/StatusCheckHook';

const ScreenWrapper = ({children}) => {
  useCheckStatus(); // Check status when any screen renders

  return <View style={{flex: 1}}>{children}</View>;
};

export default ScreenWrapper;
