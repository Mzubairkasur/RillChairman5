import React from "react";
import { StyleSheet, Text, View, ScrollView } from "react-native";
import { verticalScale, moderateScale } from "react-native-size-matters";
import colors from "../../Utils/Colors";

const RADIUS = 12;
const COLUMN_WIDTH = 150; // width for each column, can adjust

const ComplaintTable = ({ complaints }) => {
  const Cell = ({
    text,
    width,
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
          width: COLUMN_WIDTH,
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

  const renderRow = (item, lastRow) => (
    <View style={styles.row} key={item.general_remarks_no}>
      <Cell text={item.general_remarks_no} bottomLeft={lastRow} />
      <Cell text={item.date} />
      <Cell text={item.description} />
      <Cell text={item.complaint_by} />
      <Cell text={item.management_action} />
      <Cell text={item.source_name} />
      <Cell text={item.type} bottomRight={lastRow} />
    </View>
  );

  return (
    <View style={styles.tableCard}>
      <Text style={styles.headingTxtStyle}>Complaint</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          <View style={styles.row}>
            <Cell text="No" header topLeft />
            <Cell text="Date" header />
            <Cell text="Description" header />
            <Cell text="Complaint By" header />
            <Cell text="Management Action" header />
            <Cell text="Source Name" header />
            <Cell text="Type" header topRight />
          </View>

          {complaints.map((item, index) =>
            renderRow(item, index === complaints.length - 1)
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default ComplaintTable;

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
});
