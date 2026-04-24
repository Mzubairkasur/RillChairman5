import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import colors from "../../Utils/Colors";

const RADIUS = 12;
const LABEL_WIDTH = scale(155);
const VALUE_WIDTH = scale(155);

const FeeSummaryTable = ({ feeSummary = {} }) => {
  const Cell = ({
    text,
    width,
    header,
    zebra,
    topLeft,
    topRight,
    bottomLeft,
    bottomRight,
  }) => (
    <View
      style={[
        styles.cell,
        {
          width,
          backgroundColor: header
            ? colors.primary
            : zebra
            ? "#F8FAFF"
            : colors.white,
          borderTopLeftRadius: topLeft ? RADIUS : 0,
          borderTopRightRadius: topRight ? RADIUS : 0,
          borderBottomLeftRadius: bottomLeft ? RADIUS : 0,
          borderBottomRightRadius: bottomRight ? RADIUS : 0,
        },
      ]}
    >
      <Text style={[styles.cellText, header && styles.headerText]}>{text}</Text>
    </View>
  );

  const rows = [
    { label: "Payable", value: `Rs. ${feeSummary.payable ?? 0}` },
    { label: "Paid", value: `Rs. ${feeSummary.paid ?? 0}` },
    { label: "Waive Off", value: `Rs. ${feeSummary.waive_off ?? 0}` },
    { label: "Balance", value: `Rs. ${feeSummary.balance ?? 0}` },
  ];

  return (
    <View style={styles.tableCard}>
      <Text style={styles.headingTxtStyle}>Fee Summary</Text>

      {/* Header */}
      <View style={styles.row}>
        <Cell text="Type" width={LABEL_WIDTH} header topLeft />
        <Cell text="Amount" width={VALUE_WIDTH} header topRight />
      </View>

      {/* Rows */}
      {rows.map((item, index) => {
        const zebra = index % 2 === 0;
        const isLast = index === rows.length - 1;

        return (
          <View style={styles.row} key={index}>
            <Cell
              text={item.label}
              width={LABEL_WIDTH}
              zebra={zebra}
              bottomLeft={isLast}
            />
            <Cell
              text={item.value}
              width={VALUE_WIDTH}
              zebra={zebra}
              bottomRight={isLast}
            />
          </View>
        );
      })}
    </View>
  );
};

export default FeeSummaryTable;

const styles = StyleSheet.create({
  tableCard: {
    backgroundColor: colors.white,
    borderRadius: RADIUS,
    margin: moderateScale(12),
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
    paddingHorizontal: 10,
    paddingBottom: 10,
    paddingTop: 5,
  },
  headingTxtStyle: {
    fontWeight: "bold",
    fontSize: 18,
    color: colors.black,
    marginBottom: 10,
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
  },
  cell: {
    height: verticalScale(44),
    borderWidth: 0.6,
    borderColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: moderateScale(6),
  },
  cellText: {
    fontSize: moderateScale(13),
    color: "#1F2937",
  },
  headerText: {
    color: colors.white,
    fontWeight: "700",
    fontSize: moderateScale(14),
  },
});
