import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  ImageBackground,
} from "react-native";
import React, { useEffect, useState, useRef } from "react";
import Images from "../../Utils/Image";
import colors from "../../Utils/Colors";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { moderateScale, verticalScale } from "react-native-size-matters";
import { setChairmanData } from "../../redux/actions/authActions";
import { useDispatch } from "react-redux";
import { asyncStorageNames, routes } from "../../Utils/Routes";
import { StackActions } from "@react-navigation/native";
import * as Animatable from "react-native-animatable";
import { showWarning } from "../../Utils/HelperFunctions";
import { ActivityIndicator } from "react-native-paper";
import MutationHandler from "../../Services/Mutations/MutationHandler";
import { api } from "../../Utils/Api";
import { StoreData } from "../../Utils/ApiService";

const Splash = (props) => {
  const dispatch = useDispatch();

  const [timedOut, setTimedOut] = useState(false);
  const [data, setData] = useState();
  const [isReady, setIsReady] = useState(false);
  const [asyncData, setAsyncData] = useState(null);

  const backToSchoolRef = useRef(null);
  const secondTextRef = useRef(null);

  const onSuccess = async (res) => {
    console.log("onSuccess ==>>", res);
    if ("message" in res) {
      if (res?.message === "Successfully login.") {
        await StoreData(asyncData?.userName, asyncData?.password, res?.record);
        setData(res?.record);
        if (res?.record?.role === "Super Admin") {
          dispatch(setChairmanData(res?.record));
        }
        setIsReady(true);
      } else {
        setData(null);
        showWarning(res?.message);
        setIsReady(true);
      }
    } else {
      showWarning("Network error. Please connect to internet and try again.");
    }
  };

  const onError = (err) => {
    console.log("onError ==>", err);
    showWarning("Something went wrong. Please try again.");
  };

  const { mutate } = MutationHandler({
    url: api.login,
    whenSuccess: onSuccess,
    whenError: onError,
  });

  useEffect(() => {
    getUserData();
    setTimeout(() => {
      setTimedOut(true);
    }, 3000);
  }, []);

  useEffect(() => {
    if (timedOut && isReady) {
      backToSchoolRef?.current?.bounceOut?.();
      secondTextRef?.current?.fadeOut?.();
      setTimeout(() => {
        if (data) {
          if (data?.role === "Super Admin") {
            props.navigation.dispatch(
              StackActions.replace(routes.bottomTabsChairman),
            );
          }
        } else if (data === null) {
          props.navigation.dispatch(StackActions.replace(routes.login));
        }
      }, 600);
    }
  }, [timedOut, isReady]);

  const getUserData = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(
        asyncStorageNames.storeUserData,
      );
      if (jsonValue != null) {
        const userData = JSON.parse(jsonValue);
        console.log("async userData ==>", userData);
        setAsyncData(userData);
        mutate({
          username: userData.userName,
          password: userData.password,
          deviceToken: "",
          deviceInfo: "",
        });
      } else {
        setData(null);
        setIsReady(true);
      }
    } catch (e) {
      // error reading value
      console.log("getUserData error:", e);
    }
  };

  return (
    <ImageBackground
      source={Images.Splash}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <StatusBar
        animated={true}
        backgroundColor={colors.transparent}
        translucent={true}
        barStyle={"light-content"}
      />

      <View style={styles.container}>
        <Animatable.Text
          style={styles.slogan}
          ref={secondTextRef}
          animation="fadeIn"
          duration={500}
          easing="ease-in"
          delay={700}
        >
          Stimulation{"\n"}
          <Text style={{ color: colors.white }}>Creation</Text>
          {"\n"}Innovation
        </Animatable.Text>

        <ActivityIndicator
          animating={true}
          color={colors.white}
          size={moderateScale(35)}
          style={{ marginTop: verticalScale(20) }}
        />
      </View>
    </ImageBackground>
  );
};

export default Splash;

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: verticalScale(100),
    alignSelf: "center",
    alignItems: "center",
  },
  slogan: {
    fontSize: moderateScale(22),
    fontWeight: "bold",
    color: colors.white,
    textAlign: "center",
  },
});
