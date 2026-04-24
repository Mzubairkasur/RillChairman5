// import React from "react";
// import { StyleSheet, Text, View } from "react-native";
// import { scale, verticalScale, moderateScale } from "react-native-size-matters";
// import colors from "../../Utils/Colors";

// const RADIUS = 12;
// const FIRST_COLUMN_WIDTH = scale(140);
// const SECOND_COLUMN_WIDTH = scale(95);

// const TypeTotalTable = ({ totals }) => {
//   const Cell = ({
//     text,
//     width,
//     header,
//     topLeft,
//     topRight,
//     bottomLeft,
//     bottomRight,
//   }) => (
//     <View
//       style={[
//         styles.cell,
//         {
//           width,
//           backgroundColor: header ? colors.primary : colors.white,
//           borderTopLeftRadius: topLeft ? RADIUS : 0,
//           borderTopRightRadius: topRight ? RADIUS : 0,
//           borderBottomLeftRadius: bottomLeft ? RADIUS : 0,
//           borderBottomRightRadius: bottomRight ? RADIUS : 0,
//         },
//       ]}
//     >
//       <Text style={[styles.cellText, header && styles.headerText]}>{text}</Text>
//     </View>
//   );

//   const renderRow = (label, value, lastRow) => (
//     <View style={styles.row} key={label}>
//       <Cell
//         text={label.charAt(0).toUpperCase() + label.slice(1)}
//         width={FIRST_COLUMN_WIDTH}
//         bottomLeft={lastRow}
//       />
//       <Cell
//         text={value.toString()}
//         width={SECOND_COLUMN_WIDTH}
//         bottomRight={lastRow}
//       />
//     </View>
//   );

//   return (
//     <View style={styles.tableCard}>
//       <View style={styles.row}>
//         <Cell text="Type" width={FIRST_COLUMN_WIDTH} header topLeft />
//         <Cell text="Total" width={SECOND_COLUMN_WIDTH} header topRight />
//       </View>

//       {Object.entries(totals).map(([key, value], index, arr) =>
//         renderRow(key, value, index === arr.length - 1)
//       )}
//     </View>
//   );
// };

// export default TypeTotalTable;

// const styles = StyleSheet.create({
//   tableCard: {
//     backgroundColor: colors.white,
//     borderRadius: RADIUS,
//     margin: moderateScale(12),
//     overflow: "hidden",
//     shadowColor: "#000",
//     shadowOpacity: 0.08,
//     shadowRadius: 6,
//     shadowOffset: { width: 0, height: 3 },
//     elevation: 3,
//     padding: 0,
//   },

//   row: {
//     flexDirection: "row",
//   },

//   cell: {
//     height: verticalScale(44),
//     borderWidth: 0.6,
//     borderColor: "#E5E7EB",
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   cellText: {
//     fontSize: moderateScale(13),
//     color: "#1F2937",
//   },

//   headerText: {
//     color: colors.white,
//     fontWeight: "700",
//     fontSize: moderateScale(14),
//   },
// });

import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import colors from "../../Utils/Colors";

const RADIUS = 12;
const FIRST_COLUMN_WIDTH = "50%"; // wider for "Type"
const SECOND_COLUMN_WIDTH = "50%"; // wider for "Total"

const TypeTotalTable = ({ totals }) => {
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
          width,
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

  const renderRow = (label, value, lastRow) => (
    <View style={styles.row} key={label}>
      <Cell
        text={label.charAt(0).toUpperCase() + label.slice(1)}
        width={FIRST_COLUMN_WIDTH}
        bottomLeft={lastRow}
      />
      <Cell
        text={value.toString()}
        width={SECOND_COLUMN_WIDTH}
        bottomRight={lastRow}
      />
    </View>
  );

  return (
    <View style={styles.tableCard}>
      <Text style={styles.headingTxtStyle}>Attendance Detail</Text>
      <View style={styles.row}>
        <Cell text="Type" width={FIRST_COLUMN_WIDTH} header topLeft />
        <Cell text="Total" width={SECOND_COLUMN_WIDTH} header topRight />
      </View>

      {Object.entries(totals).map(([key, value], index, arr) =>
        renderRow(key, value, index === arr.length - 1)
      )}
    </View>
  );
};

export default TypeTotalTable;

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
