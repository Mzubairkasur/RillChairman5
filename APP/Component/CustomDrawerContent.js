import {StyleSheet, Text, View, TouchableOpacity, Platform} from 'react-native';
import React, {useState} from 'react';
import {
  createDrawerNavigator,
  DrawerItemList,
  DrawerContentScrollView,
  DrawerItem,
} from '@react-navigation/drawer';
import Images from '../Utils/Image';
import LinearGradient from 'react-native-linear-gradient';
import colors from '../Utils/Colors';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {setParentData, setChildData} from '../redux/actions/authActions';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {moderateScale, verticalScale, scale} from 'react-native-size-matters';
import {StackActions} from '@react-navigation/native';
import {routes} from '../Utils/Routes';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import {Image} from 'react-native-elements';
import {homePageUrl} from '../Utils/Api';
import {appVersion} from '../Utils/Constants';
import AlertModal from './AlertModal';

const CustomDrawerContent = props => {
  const [showAlertModal, setShowAlertModal] = useState(false);

  const parentData = useSelector(state => state.auth.parentData);
  const childData = useSelector(state => state.auth.childData);

  const insets = useSafeAreaInsets();
  let dispatch = useDispatch();

  const handleLogout = async () => {
    setShowAlertModal(false);
    dispatch(setParentData(null));
    dispatch(setChildData(null));
    props.navigation.closeDrawer();
    props.navigation.dispatch(StackActions.replace(routes.login));
    await AsyncStorage.clear();
  };

  const navigationHandler = screen => {
    props.navigation.closeDrawer();
    props.navigation.navigate(screen);
  };

  return (
    <View style={{flex: 1}}>
      <DrawerContentScrollView
        contentContainerStyle={{
          paddingTop: insets.top,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        }}
        {...props}>
        <View style={styles.mainView}>
          <View style={styles.firstContainer}>
            <View
              style={{alignItems: 'center', marginVertical: verticalScale(20)}}>
              <Image
                source={{
                  uri:
                    homePageUrl +
                    (parentData?.role === 'parent'
                      ? parentData?.image
                      : childData?.image),
                }}
                resizeMode="contain"
                style={styles.img}
                PlaceholderContent={
                  <Image
                    source={
                      parentData?.gender === 'Male' ||
                      childData?.gender === 'Male'
                        ? Images.MaleAvatar
                        : Images.FemaleAvatar
                    }
                    style={styles.img}
                  />
                }
              />

              <Text style={styles.userName}>
                {parentData?.role === 'parent'
                  ? parentData?.username
                  : childData?.username}
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => props.navigation.closeDrawer()}
              style={styles.closeDrawerBtn}>
              <LinearGradient
                colors={[
                  colors.buttonShades.shade_1,
                  colors.buttonShades.shade_2,
                  colors.buttonShades.shade_3,
                ]}
                style={styles.closeBtn}>
                <MaterialIcons
                  name={'keyboard-arrow-left'}
                  size={moderateScale(28)}
                  color={colors.white}
                />
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <View contentContainerStyle={{flexGrow: 1}} style={{width: '100%'}}>
            {parentData?.role === 'parent' ? null : (
              <>
                {/* <TouchableOpacity
                                    style={[styles.DrawerMainCard, { backgroundColor: '#fcf2ff' }]}
                                    onPress={() => props.navigation.navigate(routes.birthday)}
                                >
                                    <Text style={styles.DrawerSimpleText}>
                                        Birthday
                                    </Text>

                                    <Ionicons name="chevron-forward-outline" size={moderateScale(15)} color={colors.gray} />

                                </TouchableOpacity> */}

                <TouchableOpacity
                  style={[
                    styles.DrawerMainCard,
                    {backgroundColor: colors.white},
                  ]}
                  onPress={() => navigationHandler(routes.ads)}>
                  <Text style={styles.DrawerSimpleText}>Ads</Text>

                  <Ionicons
                    name="chevron-forward-outline"
                    size={moderateScale(15)}
                    color={colors.gray}
                  />
                </TouchableOpacity>
              </>
            )}

            {/* <TouchableOpacity
                            style={[styles.DrawerMainCard, { backgroundColor: '#fdf7f5' }]}
                            onPress={() => { }}
                        >
                            <Text style={styles.DrawerSimpleText}>
                                Tasks
                            </Text>

                            <Ionicons name="chevron-forward-outline" size={moderateScale(15)} color={colors.gray} />

                        </TouchableOpacity> */}

            {/* {parentData?.role === 'parent' ? null :

                            <TouchableOpacity
                                style={[styles.DrawerMainCard, { backgroundColor: '#F1FDF4' }]}
                                onPress={() => navigationHandler(routes.chatList)}
                            >
                                <Text style={styles.DrawerSimpleText}>
                                    Chat
                                </Text>

                                <Ionicons name="chevron-forward-outline" size={moderateScale(15)} color={colors.gray} />

                            </TouchableOpacity>

                        } */}

            <TouchableOpacity
              style={[styles.DrawerMainCard, {backgroundColor: colors.white}]}
              onPress={() => setShowAlertModal(true)}>
              <Text style={styles.DrawerSimpleText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </DrawerContentScrollView>

      <Text style={styles.version}>
        Version{' '}
        {Platform.OS == 'android'
          ? Math.abs(appVersion.android).toFixed(1)
          : Platform.OS == 'ios'
          ? Math.abs(appVersion.ios).toFixed(1)
          : null}
      </Text>

      <AlertModal
        visible={showAlertModal}
        message="Are you sure? You want to log out?"
        btnTitle="Log out"
        onCrossPress={() => setShowAlertModal(false)}
        onPress={() => handleLogout()}
      />
    </View>
  );
};

export default CustomDrawerContent;

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    paddingHorizontal: scale(20),
  },
  firstContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  img: {
    width: moderateScale(100),
    height: moderateScale(100),
    borderRadius: Math.round(moderateScale(100)) / 2,
    borderWidth: moderateScale(1.5),
    borderColor: colors.primary,
  },
  userName: {
    color: colors.black,
    fontWeight: '700',
    fontSize: moderateScale(18),
    marginTop: verticalScale(5),
  },
  closeDrawerBtn: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
  closeBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    width: moderateScale(35),
    height: moderateScale(35),
    borderRadius: Math.round(moderateScale(35)) / 2,
  },
  DrawerMainCard: {
    width: '100%',
    flexDirection: 'row',
    borderRadius: moderateScale(8),
    marginBottom: verticalScale(5),
    padding: verticalScale(15),
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  DrawerSimpleText: {
    fontWeight: '400',
    fontSize: moderateScale(16),
    color: colors.black,
  },
  version: {
    color: colors.gray,
    fontSize: moderateScale(14),
    marginBottom: verticalScale(30),
    textAlign: 'center',
  },
});
