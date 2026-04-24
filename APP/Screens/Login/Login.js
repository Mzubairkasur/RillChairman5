import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  useWindowDimensions,
  Keyboard,
  ImageBackground,
  TouchableOpacity,
  TextInput,
  Linking,
} from "react-native";
import React, { useState, useRef } from "react";
import Images from "../../Utils/Image";
import colors, { colorsRGBA } from "../../Utils/Colors";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { setChairmanData } from "../../redux/actions/authActions";
import { useDispatch } from "react-redux";
import { moderateScale, verticalScale, scale } from "react-native-size-matters";
import { StoreData } from "../../Utils/ApiService";
import { StackActions } from "@react-navigation/native";
import { routes } from "../../Utils/Routes";
import Loader from "../../Component/Loader";
import { showWarning } from "../../Utils/HelperFunctions";
import * as Animatable from "react-native-animatable";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MutationHandler from "../../Services/Mutations/MutationHandler";
import { api, homePageUrl } from "../../Utils/Api";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";
import { getSimpleDeviceInfo } from "../../DeviceInfo/DeviceInfo";

const color = [
  colors.buttonShades.shade_1,
  colors.buttonShades.shade_2,
  colors.buttonShades.shade_3,
];

const Login = (props) => {
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  const { height } = useWindowDimensions();
  // const testUserName = __DEV__ ? "parent261" : "";
  // const testUserPassword = __DEV__ ? "vor7gt" : "";
  const testUserName = __DEV__ ? " demoadmin@tntsol.com" : "";
  const testUserPassword = __DEV__ ? "Rills@#9597" : "";
  const [userName, setuserName] = useState(testUserName);
  const [password, setPassword] = useState(testUserPassword);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [userErrorStyle, setUserErrorStyle] = useState(styles.userError);
  const [passErrorStyle, setPassErrorStyle] = useState(styles.passError);
  const [error, seterror] = useState({
    userName: false,
    userNameMessage: "Required",
    password: false,
    passwordMessage: "Required",
  });

  const userNameInputRef = useRef(null);
  const passwordInputRef = useRef(null);
  const userNameRef = useRef(null);
  const passwordRef = useRef(null);

  const onSuccess = async (loginResponse) => {
    console.log("🚀 ~ loginResponse:", loginResponse);
    if (loginResponse?.message === "Successfully login.") {
      await StoreData(userName, password, loginResponse.record);
      if (loginResponse?.record?.role === "Super Admin") {
        dispatch(setChairmanData(loginResponse?.record));
        props.navigation.dispatch(
          StackActions.replace(routes.bottomTabsChairman),
        );
      }
    } else if (loginResponse?.message === "Invalid Username or Password") {
      console.log("please login again");
      seterror((lastVal) => {
        return {
          userName: true,
          userNameMessage: "Invalid username",
          password: true,
          passwordMessage: "invalid password",
        };
      });
      setUserErrorStyle({ ...userErrorStyle, opacity: 1 });
      setPassErrorStyle({ ...passErrorStyle, opacity: 1 });
      userNameRef?.current?.fadeInRight?.();
      passwordRef?.current?.fadeInRight?.();
      showWarning(loginResponse?.message);
    } else {
      showWarning("Sign in failed. Please try again.");
    }
  };

  const [errorModalVisible, setErrorModalVisible] = useState(false);
  const [errorModalMessage, setErrorModalMessage] = useState("");

  const onError = (err) => {
    console.log("onError ==>", err?.message);
    setErrorModalMessage(
      err?.message || "Something went wrong. Please try again.",
    );
    setErrorModalVisible(true);
  };

  const openPortalLink = () => {
    const url = `${homePageUrl}/signin`;
    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        Linking.openURL(url);
      } else {
        console.log("Can't open URL:", url);
      }
    });
    setErrorModalVisible(false);
  };

  const { mutate, isLoading } = MutationHandler({
    url: api.login,
    whenSuccess: onSuccess,
    whenError: onError,
  });

  const userNameInputHandler = (text) => {
    if (text.length > 0 && error.userName) {
      seterror((lastVal) => {
        return {
          ...lastVal,
          userName: false,
        };
      });
      setUserErrorStyle({ ...userErrorStyle, opacity: 0 });
      userNameRef?.current?.fadeOut?.();
    }
    setuserName(text);
  };

  const passwordInputHandler = (text) => {
    if (text.length > 0 && error.password) {
      seterror((lastVal) => {
        return {
          ...lastVal,
          password: false,
        };
      });
      setPassErrorStyle({ ...passErrorStyle, opacity: 0 });
      passwordRef?.current?.fadeOut?.();
    }
    setPassword(text);
  };

  const validation = () => {
    if (userName === "" && password === "") {
      seterror((lastVal) => {
        return {
          ...lastVal,
          userName: true,
          password: true,
        };
      });
      setUserErrorStyle({ ...userErrorStyle, opacity: 1 });
      setPassErrorStyle({ ...passErrorStyle, opacity: 1 });
      userNameRef?.current?.fadeInRight?.();
      passwordRef?.current?.fadeInRight?.();
    } else if (userName === "") {
      seterror((lastVal) => {
        return {
          ...lastVal,
          userName: true,
        };
      });
      setUserErrorStyle({ ...userErrorStyle, opacity: 1 });
      userNameRef?.current?.fadeInRight?.();
    } else if (password === "") {
      seterror((lastVal) => {
        return {
          ...lastVal,
          password: true,
        };
      });
      setPassErrorStyle({ ...passErrorStyle, opacity: 1 });
      passwordRef?.current?.fadeInRight?.();
    } else {
      HandleLogin();
    }
  };

  const HandleLogin = async () => {
    const infoDevice = await getSimpleDeviceInfo();
    Keyboard.dismiss();
    mutate({
      username: userName,
      password: password,
      deviceToken: "",
      deviceInfo: JSON.stringify(infoDevice),
    });
  };

  return (
    <ImageBackground
      source={Images.Splash}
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

      {/* Error Modal */}
      {errorModalVisible && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Oops!</Text>
            <Text style={styles.modalMessage}>{errorModalMessage}</Text>

            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => openPortalLink()}
            >
              <Text style={styles.modalButtonText}>Web Portal</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modalButton, { backgroundColor: colors.red }]}
              onPress={() => setErrorModalVisible(false)}
            >
              <Text style={styles.modalButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="always"
        enableOnAndroid
        style={{ flex: 1 }}
      >
        <View style={{ marginTop: verticalScale(350) }} />

        <View style={{ marginBottom: verticalScale(0) }}>
          <LinearGradient
            colors={color}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            locations={[0, 0.5, 1]}
            style={styles.inputContainer}
          >
            <Text style={[styles.title, { marginHorizontal: scale(10) }]}>
              Username
            </Text>

            <TouchableOpacity
              style={styles.fieldContainer}
              activeOpacity={1}
              onPress={() => userNameInputRef?.current?.focus()}
            >
              <TextInput
                ref={userNameInputRef}
                value={userName}
                onChangeText={userNameInputHandler}
                style={styles.inputField}
              />
            </TouchableOpacity>
          </LinearGradient>

          <Animatable.Text
            style={userErrorStyle}
            duration={500}
            ref={userNameRef}
          >
            {error.userNameMessage}
          </Animatable.Text>

          <View style={styles.gap} />

          <LinearGradient
            colors={color}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            locations={[0, 0.5, 1]}
            style={styles.inputContainer}
          >
            <Text style={[styles.title, { marginHorizontal: scale(10) }]}>
              Password
            </Text>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                flex: 1,
                backgroundColor: "white",
                borderRadius: moderateScale(25),
              }}
            >
              <TouchableOpacity
                style={styles.fieldContainer}
                activeOpacity={1}
                onPress={() => passwordInputRef?.current?.focus()}
              >
                <TextInput
                  ref={passwordInputRef}
                  value={password}
                  onChangeText={passwordInputHandler}
                  style={styles.inputField}
                  secureTextEntry={!passwordVisible}
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setPasswordVisible(!passwordVisible)}
                style={{ right: scale(15), position: "absolute" }}
              >
                <Icon
                  name={passwordVisible ? "eye-off" : "eye"}
                  size={22}
                  color={colors.primary}
                />
              </TouchableOpacity>
            </View>
          </LinearGradient>

          <Animatable.Text
            style={passErrorStyle}
            duration={500}
            ref={passwordRef}
          >
            {error.passwordMessage}
          </Animatable.Text>

          <View style={styles.gap} />

          <TouchableOpacity onPress={() => validation()}>
            <LinearGradient
              colors={color}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
              locations={[0, 0.5, 1]}
              style={styles.btn}
            >
              <Text style={styles.title}>Sign In</Text>
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.gap} />
        </View>
      </KeyboardAwareScrollView>

      <Loader visible={isLoading} roundEdges={false} />
    </ImageBackground>
  );
};

export default Login;

const styles = StyleSheet.create({
  modalOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colorsRGBA.black4,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
  modalContainer: {
    width: "80%",
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: colors.red,
  },
  modalMessage: {
    fontSize: 15,
    color: colors.black,
    textAlign: "center",
  },
  modalButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  modalButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  inputContainer: {
    flexDirection: "row",
    width: "90%",
    height: verticalScale(30),
    alignItems: "center",
    borderRadius: moderateScale(25),
    alignSelf: "center",
    borderColor: colors.white,
    borderWidth: 1.5,
  },
  fieldContainer: {
    flex: 1,
    height: "100%",
    backgroundColor: colors.white,
    borderRadius: moderateScale(25),
    justifyContent: "center",
  },
  inputField: {
    alignSelf: "center",
    paddingHorizontal: scale(10),
    fontSize: moderateScale(10),
    color: colors.black,
    height: "100%",

    // flex: 1
  },
  btn: {
    width: "90%",
    height: verticalScale(30),
    borderRadius: moderateScale(25),
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    borderColor: colors.white,
    borderWidth: 1.5,
  },
  title: {
    fontSize: moderateScale(14),
    fontWeight: "700",
    color: colors.white,
  },
  gap: {
    marginBottom: verticalScale(25),
  },
  userError: {
    fontSize: moderateScale(10),
    fontWeight: "400",
    color: colors.red,
    opacity: 0,
    marginLeft: "10%",
  },
  passError: {
    fontSize: moderateScale(10),
    fontWeight: "400",
    color: colors.red,
    opacity: 0,
    marginLeft: "10%",
  },
});
