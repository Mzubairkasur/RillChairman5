import { StyleSheet, Text, View, Dimensions, Image } from "react-native";
import React from "react";
import { routes } from "../Utils/Routes";
import Entypo from "react-native-vector-icons/Entypo";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import colors from "../Utils/Colors";
import { moderateScale, verticalScale } from "react-native-size-matters";
import ChairmanHome from "../Screens/Home/ChairmanHome";

const Tab = createBottomTabNavigator();

const BotttomNavigationChairman = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        keyboardHidesTabBar: true,
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          width: "100%",
          height: verticalScale(80),
          justifyContent: "center",
          alignItems: "center",
          paddingTop: verticalScale(10),
          backgroundColor: colors.white,
          paddingBottom: verticalScale(2),
          shadowColor: colors.black,
          shadowOffset: { width: 0.5, height: 1 },
          shadowOpacity: 0.5,
          shadowRadius: 1,
          elevation: 1,
        },
      }}
    >
      <Tab.Screen
        name={routes.bottomTabsChairman}
        component={ChairmanHome}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={styles.container}>
              <Entypo
                name="home"
                size={moderateScale(25)}
                color={focused ? colors.primary : colors.gray}
              />

              <Text
                style={[
                  styles.title,
                  { color: focused ? colors.primary : colors.gray },
                ]}
              >
                Home
              </Text>
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default BotttomNavigationChairman;

const styles = StyleSheet.create({
  container: {
    width: Dimensions.get("window").width / 5,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontWeight: "400",
    textAlign: "center",
    fontSize: moderateScale(12),
  },
});
