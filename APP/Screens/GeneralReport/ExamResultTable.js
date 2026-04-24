import React from "react";
import { StyleSheet, Text, View, ScrollView } from "react-native";
import { verticalScale, moderateScale, scale } from "react-native-size-matters";
import colors from "../../Utils/Colors";

const RADIUS = 12;
const FIRST_COLUMN_WIDTH = scale(140); // Exam/Type column
const COLUMN_WIDTH = scale(120); // Each exam column

const ExamResultTable = ({ examResults = [] }) => {
  if (!examResults.length) return null;

  // Compute grand totals
  const grandObtMarks = examResults.reduce(
    (sum, exam) => sum + (exam.obt_marks || 0),
    0
  );
  const grandTotalMarks = examResults.reduce(
    (sum, exam) => sum + (exam.total_marks || 0),
    0
  );
  const grandPercentage = grandTotalMarks
    ? ((grandObtMarks / grandTotalMarks) * 100).toFixed(2)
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
          borderBottomLeftRadius: bottomLeft ? RADIUS : 0,
          borderBottomRightRadius: bottomRight ? RADIUS : 0,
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

  return (
    <View style={styles.tableCard}>
      <Text style={styles.headingTxtStyle}>Exam</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          {/* Header */}
          <View style={styles.row}>
            <Cell text="Exam" width={FIRST_COLUMN_WIDTH} header topLeft />
            {examResults.map((exam) => (
              <Cell
                key={exam.exam_id}
                text={exam.exam}
                width={COLUMN_WIDTH}
                header
              />
            ))}
            <Cell text="Grand Total" width={COLUMN_WIDTH} header topRight />
          </View>

          {/* Marks Row */}
          <View style={styles.row}>
            <Cell text="Marks" width={FIRST_COLUMN_WIDTH} />
            {examResults.map((exam) => (
              <Cell
                key={exam.exam_id}
                text={`${exam.obt_marks}/${exam.total_marks}`}
                width={COLUMN_WIDTH}
              />
            ))}
            <Cell
              text={`${grandObtMarks}/${grandTotalMarks}`}
              width={COLUMN_WIDTH}
              lastColumn
            />
          </View>

          {/* Percentage Row */}
          <View style={styles.row}>
            <Cell text="Percentage" width={FIRST_COLUMN_WIDTH} />
            {examResults.map((exam) => (
              <Cell
                key={exam.exam_id}
                text={exam.percentage?.toFixed(2) || "-"}
                width={COLUMN_WIDTH}
              />
            ))}
            <Cell text={grandPercentage} width={COLUMN_WIDTH} lastColumn />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default ExamResultTable;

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
