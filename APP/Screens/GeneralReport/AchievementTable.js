import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { verticalScale, moderateScale } from "react-native-size-matters";
import colors from "../../Utils/Colors";

const RADIUS = 12;
const FIRST_COLUMN_WIDTH = "20%"; // wider for "Type"
const SECOND_COLUMN_WIDTH = "40%"; // wider for "Total"

const AchievementTable = ({ achievements }) => {
  const COLUMN_WIDTH = `${100 / 3}%`; // 3 equal columns

  const Cell = ({
    width,
    text,
    header,
    topLeft,
    topRight,
    bottomLeft,
    bottomRight,
  }) => (
    <View
      style={[
        styles.cell,
        {
          width: width,
          backgroundColor: header ? colors.primary : colors.white,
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

  const renderRow = (achievement, lastRow) => (
    <View style={styles.row} key={achievement.achievement_no}>
      <Cell
        width={FIRST_COLUMN_WIDTH}
        text={achievement.achievement_no}
        bottomLeft={lastRow}
      />
      <Cell width={SECOND_COLUMN_WIDTH} text={achievement.date} />
      <Cell
        width={SECOND_COLUMN_WIDTH}
        text={achievement.note}
        bottomRight={lastRow}
      />
    </View>
  );

  return (
    <View style={styles.tableCard}>
      <Text style={styles.headingTxtStyle}>Achievement</Text>
      <View style={styles.row}>
        <Cell text="No" width={FIRST_COLUMN_WIDTH} header topLeft />
        <Cell text="Date" width={SECOND_COLUMN_WIDTH} header />
        <Cell text="Achievement" width={SECOND_COLUMN_WIDTH} header topRight />
      </View>

      {achievements.map((ach, index) =>
        renderRow(ach, index === achievements.length - 1)
      )}
    </View>
  );
};

export default AchievementTable;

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
