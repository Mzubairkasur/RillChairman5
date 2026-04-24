import React from "react";
import { StyleSheet, Text, View, ScrollView } from "react-native";
import { verticalScale, moderateScale, scale } from "react-native-size-matters";
import colors from "../../Utils/Colors";

const RADIUS = 12;
const FIRST_COLUMN_WIDTH = scale(120);
const COLUMN_WIDTH = scale(100);

const DailyIncomeExpenseTable = ({
  list = [],
  grandSummary = {},
  title = "Daily Income Expense",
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
            <Cell text="Date" width={FIRST_COLUMN_WIDTH} header topLeft />
            <Cell text="Cash" width={COLUMN_WIDTH} header />
            <Cell text="Bank" width={COLUMN_WIDTH} header />
            <Cell text="Total" width={COLUMN_WIDTH} header />
            <Cell text="Expense" width={COLUMN_WIDTH} header />
            <Cell text="Balance" width={COLUMN_WIDTH} header topRight />
          </View>

          {/* Rows */}
          {list.map((item, index) => {
            const zebra = index % 2 === 0;
            return (
              <View style={styles.row} key={item.date}>
                <Cell
                  text={item.date}
                  width={FIRST_COLUMN_WIDTH}
                  zebra={zebra}
                />
                <Cell
                  text={item.cash_total}
                  width={COLUMN_WIDTH}
                  zebra={zebra}
                />
                <Cell
                  text={item.bank_total}
                  width={COLUMN_WIDTH}
                  zebra={zebra}
                />
                <Cell
                  text={item.grand_total}
                  width={COLUMN_WIDTH}
                  zebra={zebra}
                />
                <Cell
                  text={item.total_expense}
                  width={COLUMN_WIDTH}
                  zebra={zebra}
                />
                <Cell text={item.balance} width={COLUMN_WIDTH} zebra={zebra} />
              </View>
            );
          })}

          {/* Grand Total Row */}
          <View style={styles.row}>
            <Cell text="Grand Total" width={FIRST_COLUMN_WIDTH} bottomLeft />
            <Cell text={grandSummary.cash_total} width={COLUMN_WIDTH} />
            <Cell text={grandSummary.bank_total} width={COLUMN_WIDTH} />
            <Cell text={grandSummary.grand_total} width={COLUMN_WIDTH} />
            <Cell text={grandSummary.total_expense} width={COLUMN_WIDTH} />
            <Cell
              text={grandSummary.balance}
              width={COLUMN_WIDTH}
              bottomRight
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default DailyIncomeExpenseTable;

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
