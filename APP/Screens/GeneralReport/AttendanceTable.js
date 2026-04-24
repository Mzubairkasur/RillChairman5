import React from "react";
import { StyleSheet, Text, View, ScrollView } from "react-native";
import { verticalScale, moderateScale, scale } from "react-native-size-matters";
import colors from "../../Utils/Colors";

const RADIUS = 12;
const FIRST_COLUMN_WIDTH = scale(140); // Type/Month column
const COLUMN_WIDTH = scale(95); // Month columns

const MonthAttendanceTable = ({ monthTotals = {} }) => {
  const months = Object.keys(monthTotals); // ["2025-03", "2025-04", ...]

  const types = ["present", "absent", "leave", "late"];

  // Compute totals and percentages
  const typeTotals = {};
  types.forEach((type) => {
    typeTotals[type] = months.reduce(
      (sum, month) => sum + (monthTotals[month][type] || 0),
      0
    );
  });

  const grandTotal = months.reduce(
    (sum, month) => sum + (monthTotals[month].total || 0),
    0
  );

  const percentagePerMonth = months.map((month) => {
    const m = monthTotals[month];
    if (!m.total) return "-";
    return ((m.present / m.total) * 100).toFixed(0) + "%";
  });

  const grandPresent = typeTotals.present;
  const grandPercentage = grandTotal
    ? ((grandPresent / grandTotal) * 100).toFixed(0) + "%"
    : "-";

  const Cell = ({
    text,
    width,
    header,
    zebra,
    lastColumn,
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
            : lastColumn
            ? colors.lightPrimary
            : zebra
            ? "#F8FAFF"
            : colors.white,
          borderTopLeftRadius: topLeft ? RADIUS : 0,
          borderTopRightRadius: topRight ? RADIUS : 0,
          // borderBottomLeftRadius: bottomLeft ? RADIUS : 0,
          // borderBottomRightRadius: bottomRight ? RADIUS : 0,
        },
      ]}
    >
      <Text
        style={[
          styles.cellText,
          header && styles.headerText,
          lastColumn && styles.boldText,
        ]}
      >
        {text}
      </Text>
    </View>
  );

  // Helper to format month "2025-03" → "Mar-2025"
  const formatMonth = (month) => {
    const [year, mon] = month.split("-");
    const map = {
      "01": "Jan",
      "02": "Feb",
      "03": "Mar",
      "04": "Apr",
      "05": "May",
      "06": "Jun",
      "07": "Jul",
      "08": "Aug",
      "09": "Sep",
      10: "Oct",
      11: "Nov",
      12: "Dec",
    };
    return `${map[mon]}-${year}`;
  };

  return (
    <View style={styles.tableCard}>
      <Text style={styles.headingTxtStyle}>Attendance Detail</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          {/* Header */}
          <View style={styles.row}>
            <Cell text="Type/Month" width={FIRST_COLUMN_WIDTH} header topLeft />
            {months.map((month, index) => (
              <Cell
                key={month}
                text={formatMonth(month)}
                width={COLUMN_WIDTH}
                header
              />
            ))}
            <Cell text="Grand Total" width={COLUMN_WIDTH} header topRight />
          </View>

          {/* Rows: present/absent/leave/late */}
          {types.map((type, rowIndex) => {
            const zebra = rowIndex % 2 === 0;
            return (
              <View style={styles.row} key={type}>
                <Cell
                  text={type.charAt(0).toUpperCase() + type.slice(1)}
                  width={FIRST_COLUMN_WIDTH}
                  zebra={zebra}
                />
                {months.map((month) => (
                  <Cell
                    key={month}
                    text={(monthTotals[month][type] || 0).toString()}
                    width={COLUMN_WIDTH}
                    zebra={zebra}
                  />
                ))}
                <Cell
                  text={typeTotals[type].toString()}
                  width={COLUMN_WIDTH}
                  zebra={zebra}
                  lastColumn
                />
              </View>
            );
          })}

          {/* Total Row */}
          <View style={styles.row}>
            <Cell text="Total" width={FIRST_COLUMN_WIDTH} bottomLeft />
            {months.map((month) => (
              <Cell
                key={month}
                text={`${monthTotals[month].present || 0}/${
                  monthTotals[month].total || 0
                }`}
                width={COLUMN_WIDTH}
              />
            ))}
            <Cell
              text={`${grandPresent}/${grandTotal}`}
              width={COLUMN_WIDTH}
              bottomRight
              lastColumn
            />
          </View>

          {/* Percentage Row */}
          <View style={styles.row}>
            <Cell text="Percentage" width={FIRST_COLUMN_WIDTH} />
            {percentagePerMonth.map((val, index) => (
              <Cell key={index} text={val} width={COLUMN_WIDTH} />
            ))}
            <Cell text={grandPercentage} width={COLUMN_WIDTH} lastColumn />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default MonthAttendanceTable;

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
    paddingHorizontal: moderateScale(4),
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
