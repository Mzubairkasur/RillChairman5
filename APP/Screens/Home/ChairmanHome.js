import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  StatusBar,
  Modal,
  ImageBackground,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import Images from "../../Utils/Image";
import LinearGradient from "react-native-linear-gradient";
import colors, { randomColors } from "../../Utils/Colors";
import { useSelector, useDispatch } from "react-redux";
import { routes } from "../../Utils/Routes";
import moment from "moment";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import Entypo from "react-native-vector-icons/Entypo";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ConstantStyles } from "../../Utils/ConstantStyles";
import { setChairmanData } from "../../redux/actions/authActions";
import { Image } from "react-native-elements";
import { api, homePageUrl } from "../../Utils/Api";
import AlertModal from "../../Component/AlertModal";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { StackActions, useFocusEffect } from "@react-navigation/native";
import useCheckStatus, {
  useCheckUserStatus,
} from "../../Hooks/StatusCheckHook";
import { useUpdateFcmToken } from "../../Hooks/FcmTokenUpdate";
import { menuButtons } from "../../Utils/Constants";

const ChairmanHome = (props) => {
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();

  const [showAlertModal, setShowAlertModal] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [notificationCount, setNotificationCount] = useState(0);
  const [noticeBoardCount, setNoticeBoardCount] = useState(0);

  const chairmanData = useSelector((state) => state.auth.chairmanData);

  const handleLogout = async () => {
    setShowAlertModal(false);
    dispatch(setChairmanData(null));
    props.navigation.dispatch(StackActions.replace(routes.login));
    await AsyncStorage.clear();
  };

  useCheckUserStatus(
    chairmanData?.id,
    chairmanData?.role,
    setShowLogoutModal,
    handleLogout,
  );
  console.log("Chairman Data", chairmanData);

  useUpdateFcmToken(chairmanData?.student_sibling_id, "parent");

  return (
    <ImageBackground
      source={Images.Background}
      style={{
        flex: 1,
        paddingTop: insets.top,
      }}
      resizeMode="cover"
    >
      <StatusBar
        animated={true}
        backgroundColor={colors.transparent}
        translucent={true}
        barStyle={"dark-content"}
      />

      <View style={{ flex: 0.25 }}>
        <View style={{ paddingHorizontal: scale(25) }}>
          <View style={styles.firstContainer}>
            <TouchableOpacity
              onPress={() => setShowAlertModal(true)}
              style={styles.arrow}
            >
              <MaterialCommunityIcons
                name="logout"
                color={colors.black}
                size={moderateScale(25)}
                style={{ transform: [{ scaleX: -1 }] }}
              />
            </TouchableOpacity>

            {/* <View style={styles.secondContainer}>
              <NotificationIcon
                count={noticeBoardCount}
                onPress={() =>
                  props.navigation.navigate(routes.noticeBoard, {
                    roleType: "parent",
                  })
                }
                icon={
                  <MaterialCommunityIcons
                    name="card-account-details-star-outline"
                    size={moderateScale(18)}
                    color="white"
                  />
                }
              />

              <NotificationIcon
                count={0}
                onPress={() =>
                  props.navigation.navigate(routes.birthday, {
                    roleType: "parent",
                  })
                }
                icon={
                  <FontAwesome5
                    name={"birthday-cake"}
                    size={moderateScale(18)}
                    color="white"
                  />
                }
              />
              <NotificationIcon
                count={notificationCount}
                onPress={() =>
                  props.navigation.navigate(routes.notificions, {
                    roleType: "parent",
                  })
                }
                icon={
                  <Ionicons
                    name={"notifications-outline"}
                    size={moderateScale(20)}
                    color="white"
                  />
                }
              />

              <View />
            </View> */}
          </View>

          <View style={styles.headerWrap}>
            <Text style={styles.headertextone} numberOfLines={1}>
              {chairmanData?.username}
            </Text>

            <View style={{ flexDirection: "row" }}>
              <Text style={styles.headertexttwo} numberOfLines={1}>
                Chairman
              </Text>
            </View>
            <View style={{ flexDirection: "row" }}>
              <Text style={styles.headertexttwo} numberOfLines={1}>
                {chairmanData?.sch_name}
              </Text>
            </View>

            <View style={{ flexDirection: "row" }}>
              <Text style={styles.headertexttwo} numberOfLines={1}>
                {chairmanData?.father_phone}
              </Text>
            </View>
          </View>
        </View>
      </View>
      <View style={[ConstantStyles.mainView, { flex: 0.75 }]}>
        <View style={styles.firstRow}>
          {menuButtons?.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.studentBtnTouch}
              onPress={() => props.navigation.navigate(item.route)}
            >
              <LinearGradient
                colors={item.colors}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
                style={[styles.studentBtn, { borderColor: item.borderColor }]}
              >
                {item.isStar && (
                  <Entypo
                    name="star"
                    style={styles.star}
                    size={14}
                    color={colors.white}
                  />
                )}
                <View style={styles.iconBtn}>{item.icon}</View>
                <Text style={styles.studentBtnTxt}>{item.title}</Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <AlertModal
        visible={showAlertModal}
        message="Are you sure? You want to log out?"
        btnTitle="Log out"
        onCrossPress={() => setShowAlertModal(false)}
        onPress={() => handleLogout()}
      />

      <AlertModal
        visible={showLogoutModal}
        message="You are blocked by admin."
        btnTitle="Log out"
        onCrossPress={() => setShowLogoutModal(false)}
        onPress={() => handleLogout()}
      />
    </ImageBackground>
  );
};
export default ChairmanHome;

const styles = StyleSheet.create({
  firstContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: verticalScale(10),
  },
  secondContainer: {
    // width: '30%',
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  arrow: {
    marginTop: verticalScale(5),
    alignSelf: "flex-start",
  },

  headerWrap: {
    alignItems: "center",
  },
  headertextone: {
    color: colors.black,
    fontWeight: "700",
    fontSize: moderateScale(24),
    marginTop: verticalScale(15),
  },

  headertexttwo: {
    fontSize: moderateScale(14),
    fontWeight: "900",
    color: colors.black,
  },

  firstRow: {
    flexDirection: "row",
    flexWrap: "wrap", // 👈 IMPORTANT
    justifyContent: "space-evenly",
    marginTop: verticalScale(7),
  },

  iconBtn: {
    alignItems: "center",
  },

  studentBtnTouch: {
    width: "28%",
    height: verticalScale(75),
    borderRadius: moderateScale(8),
    marginTop: verticalScale(20),
  },

  studentBtn: {
    width: "100%",
    height: "100%",
    justifyContent: "space-between",
    paddingTop: verticalScale(9),
    paddingBottom: verticalScale(12),
    paddingHorizontal: scale(7),
    borderWidth: 1,
    borderRadius: moderateScale(8),
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: verticalScale(2),
    },
    shadowOpacity: 0.14,
    shadowRadius: moderateScale(4),
    elevation: 4,
  },
  studentBtnTxt: {
    fontSize: moderateScale(12),
    fontWeight: "600",
    color: colors.black,
    textAlign: "center",
  },

  star: {
    alignSelf: "flex-end",
    position: "absolute",
    top: verticalScale(3),
    right: verticalScale(3),
  },
});
