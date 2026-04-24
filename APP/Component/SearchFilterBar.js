import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { moderateScale, verticalScale } from "react-native-size-matters";
import Icon from "react-native-vector-icons/Ionicons";
import colors from "../Utils/Colors";

const SearchFilterBar = ({ onPress, onFilterPress, searchText }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      {/* Placeholder Text */}
      <Text style={styles.text}>
        {searchText || "Search by Branch Id or Session Id"}
      </Text>

      {/* Filter Icon Button */}
      <TouchableOpacity onPress={onFilterPress} style={styles.filterBtn}>
        <Icon name="options-outline" size={22} color={colors.black} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default SearchFilterBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.white,
    borderColor: colors.red,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 50,
    marginHorizontal: moderateScale(12),
    marginTop: verticalScale(20),
  },
  text: {
    color: colors.black,
    fontSize: 14,
  },
  filterBtn: {
    padding: 6,
  },
});
