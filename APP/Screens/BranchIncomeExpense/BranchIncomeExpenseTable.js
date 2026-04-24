import React from "react";
import { StyleSheet, Text, View, ScrollView } from "react-native";
import { verticalScale, moderateScale, scale } from "react-native-size-matters";
import colors from "../../Utils/Colors";

const RADIUS = 12;
const FIRST_COLUMN_WIDTH = scale(120);
const COLUMN_WIDTH = scale(100);

const BranchIncomeExpenseTable = ({
  list = [],
  grandSummary = {},
  title = "Branch Income Expense",
}) => {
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

  return (
    <View style={styles.tableCard}>
      <Text style={styles.headingTxtStyle}>{title}</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          {/* Header */}
          <View style={styles.row}>
            <Cell text="Branch" width={FIRST_COLUMN_WIDTH} header topLeft />
            <Cell text="Collections" width={COLUMN_WIDTH} header />
            <Cell text="Salary" width={COLUMN_WIDTH} header />
            <Cell text="Expenses" width={COLUMN_WIDTH} header />
            <Cell text="Profit" width={COLUMN_WIDTH} header topRight />
          </View>

          {/* Rows */}
          {list.map((item, index) => {
            const zebra = index % 2 === 0;
            return (
              <View style={styles.row} key={item.date}>
                <Cell
                  text={item.branch}
                  width={FIRST_COLUMN_WIDTH}
                  zebra={zebra}
                />
                <Cell
                  text={item.collections}
                  width={COLUMN_WIDTH}
                  zebra={zebra}
                />
                <Cell text={item.salary} width={COLUMN_WIDTH} zebra={zebra} />

                <Cell text={item.expenses} width={COLUMN_WIDTH} zebra={zebra} />
                <Cell text={item.profit} width={COLUMN_WIDTH} zebra={zebra} />
              </View>
            );
          })}

          {/* Grand Total Row */}
          <View style={styles.row}>
            <Cell text="Grand Total" width={FIRST_COLUMN_WIDTH} bottomLeft />
            <Cell text={grandSummary.collections} width={COLUMN_WIDTH} />
            <Cell text={grandSummary.salary} width={COLUMN_WIDTH} />
            <Cell text={grandSummary.expenses} width={COLUMN_WIDTH} />
            <Cell text={grandSummary.profit} width={COLUMN_WIDTH} bottomRight />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default BranchIncomeExpenseTable;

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
