import React from "react";
import { StyleSheet, Text, View, ScrollView } from "react-native";
import { verticalScale, moderateScale, scale } from "react-native-size-matters";
import colors from "../../Utils/Colors";

const RADIUS = 12;
const FIRST_COLUMN_WIDTH = scale(140); // Subject column
const COLUMN_WIDTH = scale(100); // Test columns

const SubjectReportTable = ({ subjectReport = [] }) => {
  if (!subjectReport.length) return null;

  // Collect all unique test names
  const allTests = Array.from(
    new Set(subjectReport.flatMap((s) => s.tests.map((t) => t.test_name)))
  );

  // Helper to calculate totals per subject
  const getTotalMarks = (tests) =>
    tests.reduce((sum, t) => sum + (t.get_marks || 0), 0);
  const getTotalMax = (tests) =>
    tests.reduce((sum, t) => sum + (t.max_marks || 0), 0);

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
      <Text style={styles.headingTxtStyle}>Test Results</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          {/* Header */}
          <View style={styles.row}>
            <Cell
              text="Subject/Test"
              width={FIRST_COLUMN_WIDTH}
              header
              topLeft
            />
            {allTests.map((test) => (
              <Cell key={test} text={test} width={COLUMN_WIDTH} header />
            ))}
            <Cell text="Total" width={COLUMN_WIDTH} header />
            <Cell text="Percentage" width={COLUMN_WIDTH} header topRight />
          </View>

          {/* Rows */}
          {subjectReport.map((subject, idx) => {
            const zebra = idx % 2 === 0;
            const totalObt = getTotalMarks(subject.tests);
            const totalMax = getTotalMax(subject.tests);
            const percentage = totalMax
              ? ((totalObt / totalMax) * 100).toFixed(2) + "%"
              : "-";

            return (
              <View style={styles.row} key={subject.subject_id}>
                <Cell
                  text={subject.subject_name}
                  width={FIRST_COLUMN_WIDTH}
                  zebra={zebra}
                />
                {allTests.map((test) => {
                  const t = subject.tests.find((x) => x.test_name === test);
                  return (
                    <Cell
                      key={test}
                      text={t ? `${t.get_marks}/${t.max_marks}` : "-"}
                      width={COLUMN_WIDTH}
                      zebra={zebra}
                    />
                  );
                })}
                <Cell
                  text={`${totalObt}/${totalMax}`}
                  width={COLUMN_WIDTH}
                  zebra={zebra}
                />
                <Cell
                  text={percentage}
                  width={COLUMN_WIDTH}
                  zebra={zebra}
                  lastColumn
                />
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

export default SubjectReportTable;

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
