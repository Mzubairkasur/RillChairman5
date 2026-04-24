import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { verticalScale, moderateScale, scale } from "react-native-size-matters";
import colors from "../../Utils/Colors";

const RADIUS = 12;
const COLUMN_WIDTH = scale(90);
const FIRST_COLUMN_WIDTH = scale(120);

const BranchStrengthTable = ({ list = [], grandTotal = {} }) => {
  const Cell = ({
    text,
    width,
    header,
    zebra,
    lastRow,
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
      <Text
        style={[
          styles.cellText,
          header && styles.headerText,
          lastRow && styles.boldText,
        ]}
      >
        {text}
      </Text>
    </View>
  );

  return (
    <View style={styles.tableCard}>
      <Text style={styles.headingTxtStyle}>Branch-Wise Strength</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          {/* Header */}
          <View style={styles.row}>
            <Cell text="Branch" width={FIRST_COLUMN_WIDTH} header topLeft />
            <Cell text="Male" width={COLUMN_WIDTH} header />
            <Cell text="Female" width={COLUMN_WIDTH} header />
            <Cell text="Total" width={COLUMN_WIDTH} header topRight />
          </View>

          {/* Rows */}
          {list.map((item, index) => {
            const zebra = index % 2 === 0;
            return (
              <View style={styles.row} key={item.brc_id}>
                <Cell
                  text={item.branch_name}
                  width={FIRST_COLUMN_WIDTH}
                  zebra={zebra}
                />
                <Cell
                  text={item.total_male}
                  width={COLUMN_WIDTH}
                  zebra={zebra}
                />
                <Cell
                  text={item.total_female}
                  width={COLUMN_WIDTH}
                  zebra={zebra}
                />
                <Cell
                  text={item.total_students}
                  width={COLUMN_WIDTH}
                  zebra={zebra}
                />
              </View>
            );
          })}

          {/* Grand Total */}
          <View style={styles.row}>
            <Cell text="Grand Total" width={FIRST_COLUMN_WIDTH} bottomLeft />
            <Cell
              text={grandTotal.total_male?.toString()}
              width={COLUMN_WIDTH}
            />
            <Cell
              text={grandTotal.total_female?.toString()}
              width={COLUMN_WIDTH}
            />
            <Cell
              text={grandTotal.total_students?.toString()}
              width={COLUMN_WIDTH}
              bottomRight
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default BranchStrengthTable;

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
  boldText: {
    fontWeight: "700",
    color: colors.primary,
  },
});
