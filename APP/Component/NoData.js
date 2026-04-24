import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { scale } from "react-native-size-matters";
import colors from "../Utils/Colors";

const NoData = ({ message = "No Records Found" }) => {
  return (
    <View style={styles.container}>
      <Image
        source={require("../Assets/Images/empty.png")}
        style={styles.imageStyle}
      />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
};

export default NoData;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 40,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 50,
  },
  imageStyle: {
    height: scale(100),
    width: scale(100),
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: colors.black,
    fontWeight: "900",
  },
});
