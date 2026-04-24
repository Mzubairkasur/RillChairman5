import React from "react";
import { StyleSheet, Text, View, ScrollView } from "react-native";
import { verticalScale, moderateScale, scale } from "react-native-size-matters";
import colors from "../../Utils/Colors";

const RADIUS = 12;
const FIRST_COLUMN_WIDTH = scale(140);
const COLUMN_WIDTH = scale(90);
const SR_WIDTH = scale(60);

const AttendanceTable = ({
  list = {},
  classTotals = {},
  grandTotal = {},
  title = "Summary",
}) => {
  // 🔁 Convert object → array
  const formattedList = Object.entries(list || {}).map(([key, value]) => ({
    name: key,
    ...value,
  }));

  // 🔹 Extract class name (Three, Four...)
  const getClassName = (name) => name.split(" ")[0];

  // 🔹 Map class name → class_id (from API)
  const classMap = {
    Three: "6",
    Four: "7",
    Five: "8",
    Six: "9",
    Seven: "10",
  };

  const Cell = ({
    text,
    width,
    header,
    zebra,
    topLeft,
    topRight,
    bottomLeft,
    bottomRight,
    bold,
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
          bold && { fontWeight: "bold" },
        ]}
      >
        {text}
      </Text>
    </View>
  );

  let sr = 1;
  let prevClass = null;

  return (
    <View style={styles.tableCard}>
      <Text style={styles.headingTxtStyle}>{title}</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          {/* HEADER */}
          <View style={styles.row}>
            <Cell
              text="Class (Section)"
              width={FIRST_COLUMN_WIDTH}
              header
              topLeft
            />
            <Cell text="Strength" width={COLUMN_WIDTH} header />
            <Cell text="Present" width={COLUMN_WIDTH} header />
            <Cell text="Absent" width={COLUMN_WIDTH} header />
            <Cell text="Leave" width={COLUMN_WIDTH} header topRight />
          </View>

          {/* ROWS */}
          {formattedList.map((item, index) => {
            const zebra = index % 2 === 0;
            const currentClass = getClassName(item.name);

            const rows = [];

            // ✅ Insert class total BEFORE next class starts
            if (prevClass && prevClass !== currentClass) {
              const total = classTotals[classMap[prevClass]];

              // Total row
              rows.push(
                <View style={styles.row} key={`total-${prevClass}`}>
                  <Cell
                    text={`Total ${prevClass}`}
                    width={FIRST_COLUMN_WIDTH}
                    bold
                  />
                  <Cell
                    text={total?.total_students || 0}
                    width={COLUMN_WIDTH}
                  />
                  <Cell text={total?.present || 0} width={COLUMN_WIDTH} />
                  <Cell text={total?.absent || 0} width={COLUMN_WIDTH} />
                  <Cell text={total?.leave || 0} width={COLUMN_WIDTH} />
                </View>,
              );

              // Boys/Girls row
              rows.push(
                <View style={styles.row} key={`gender-${prevClass}`}>
                  <Cell
                    text={`Boys (${total?.total_male || 0}) Girls (${
                      total?.total_female || 0
                    }) Strength (${total?.total_students || 0})`}
                    width={FIRST_COLUMN_WIDTH + COLUMN_WIDTH * 4}
                    bold
                  />
                </View>,
              );
            }

            prevClass = currentClass;

            // Normal row
            rows.push(
              <View style={styles.row} key={item.name}>
                <Cell
                  text={item.name}
                  width={FIRST_COLUMN_WIDTH}
                  zebra={zebra}
                />
                <Cell
                  text={item.total_students || "-"}
                  width={COLUMN_WIDTH}
                  zebra={zebra}
                />
                <Cell
                  text={item.present || 0}
                  width={COLUMN_WIDTH}
                  zebra={zebra}
                />
                <Cell
                  text={item.absent || 0}
                  width={COLUMN_WIDTH}
                  zebra={zebra}
                />
                <Cell
                  text={item.leave || 0}
                  width={COLUMN_WIDTH}
                  zebra={zebra}
                />
              </View>,
            );

            return rows;
          })}

          {/* LAST CLASS TOTAL */}
          {prevClass && (
            <>
              <View style={styles.row}>
                <Cell
                  text={`Total ${prevClass}`}
                  width={FIRST_COLUMN_WIDTH}
                  bold
                />
                <Cell
                  text={classTotals[classMap[prevClass]]?.total_students || 0}
                  width={COLUMN_WIDTH}
                />
                <Cell
                  text={classTotals[classMap[prevClass]]?.present || 0}
                  width={COLUMN_WIDTH}
                />
                <Cell
                  text={classTotals[classMap[prevClass]]?.absent || 0}
                  width={COLUMN_WIDTH}
                />
                <Cell
                  text={classTotals[classMap[prevClass]]?.leave || 0}
                  width={COLUMN_WIDTH}
                />
              </View>

              <View style={styles.row}>
                <Cell
                  text={`Boys (${
                    classTotals[classMap[prevClass]]?.total_male || 0
                  }) Girls (${
                    classTotals[classMap[prevClass]]?.total_female || 0
                  }) Strength (${
                    classTotals[classMap[prevClass]]?.total_students || 0
                  })`}
                  width={FIRST_COLUMN_WIDTH + COLUMN_WIDTH * 4}
                  bold
                />
              </View>
            </>
          )}

          {/* GRAND TOTAL */}
          <View style={styles.row}>
            <Cell
              text="Grand Total"
              width={FIRST_COLUMN_WIDTH}
              bottomLeft
              bold
            />
            <Cell text={grandTotal.total_students || 0} width={COLUMN_WIDTH} />
            <Cell text={grandTotal.present || 0} width={COLUMN_WIDTH} />
            <Cell text={grandTotal.absent || 0} width={COLUMN_WIDTH} />
            <Cell
              text={grandTotal.leave || 0}
              width={COLUMN_WIDTH}
              bottomRight
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default AttendanceTable;

// ✅ SAME STYLES (UNCHANGED)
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
