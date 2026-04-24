// import React from "react";
// import { StyleSheet, Text, View, ScrollView } from "react-native";
// import { verticalScale, moderateScale, scale } from "react-native-size-matters";
// import colors from "../../Utils/Colors";

// const RADIUS = 12;
// const FIRST_COLUMN_WIDTH = scale(120);
// const COLUMN_WIDTH = scale(120);

// const BranchWiseSummaryTable = ({
//   list = [],
//   grandSummary = {},
//   title = "Branch Wise Summary",
// }) => {
//   const Cell = ({
//     text,
//     width,
//     header,
//     zebra,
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
//           backgroundColor: header
//             ? colors.primary
//             : zebra
//             ? "#F8FAFF"
//             : colors.white,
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

//   return (
//     <View style={styles.tableCard}>
//       <Text style={styles.headingTxtStyle}>{title}</Text>

//       <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//         <View>
//           {/* Header */}
//           <View style={styles.row}>
//             <Cell
//               text="Admission Student"
//               width={FIRST_COLUMN_WIDTH}
//               header
//               topLeft
//             />
//             <Cell text="Left Student" width={FIRST_COLUMN_WIDTH} header />
//             <Cell text="Total Strength" width={COLUMN_WIDTH} header />
//             <Cell text="Free Strength" width={COLUMN_WIDTH} header />
//             <Cell text="Total Amount" width={COLUMN_WIDTH} header />
//             <Cell text="Paid Amount" width={COLUMN_WIDTH} header />
//             <Cell text="Paid Strength" width={COLUMN_WIDTH} header />
//             <Cell text="Waive Off" width={COLUMN_WIDTH} header />
//             <Cell text="Unpaid Amount" width={COLUMN_WIDTH} header />
//             <Cell text="Unpaid Strength" width={COLUMN_WIDTH} header />
//             <Cell text="Paid Percent" width={COLUMN_WIDTH} header />
//             <Cell text="Unpaid Percent" width={COLUMN_WIDTH} header />
//             <Cell text="Average Amount" width={COLUMN_WIDTH} header topRight />
//           </View>
//           {/* Rows */}
//           {list.map((item, index) => {
//             const zebra = index % 2 === 0;
//             return (
//               <View style={styles.row} key={item.date}>
//                 <Cell
//                   text={item.adm_std ? item.adm_std : "-"}
//                   width={FIRST_COLUMN_WIDTH}
//                   zebra={zebra}
//                 />
//                 <Cell text={item.left_std} width={COLUMN_WIDTH} zebra={zebra} />
//                 <Cell
//                   text={item.total_strength}
//                   width={COLUMN_WIDTH}
//                   zebra={zebra}
//                 />
//                 <Cell
//                   text={item.free_strength}
//                   width={COLUMN_WIDTH}
//                   zebra={zebra}
//                 />
//                 <Cell
//                   text={item.total_amount}
//                   width={COLUMN_WIDTH}
//                   zebra={zebra}
//                 />

//                 <Cell
//                   text={item.paid_amount}
//                   width={COLUMN_WIDTH}
//                   zebra={zebra}
//                 />

//                 <Cell
//                   text={item.paid_strength}
//                   width={COLUMN_WIDTH}
//                   zebra={zebra}
//                 />

//                 <Cell
//                   text={item.waive_off}
//                   width={COLUMN_WIDTH}
//                   zebra={zebra}
//                 />

//                 <Cell
//                   text={item.unpaid_amount}
//                   width={COLUMN_WIDTH}
//                   zebra={zebra}
//                 />

//                 <Cell
//                   text={item.paid_percent}
//                   width={COLUMN_WIDTH}
//                   zebra={zebra}
//                 />

//                 <Cell
//                   text={item.unpaid_percent}
//                   width={COLUMN_WIDTH}
//                   zebra={zebra}
//                 />

//                 <Cell
//                   text={item.avg_amount}
//                   width={COLUMN_WIDTH}
//                   zebra={zebra}
//                 />

//                 <Cell
//                   text={item.avg_amount}
//                   width={COLUMN_WIDTH}
//                   zebra={zebra}
//                 />
//               </View>
//             );
//           })}

//           {/* Grand Total Row */}
//           <View style={styles.row}>
//             <Cell text="Grand Total" width={FIRST_COLUMN_WIDTH} bottomLeft />
//             <Cell text={grandSummary.left_std} width={COLUMN_WIDTH} />
//             <Cell text={grandSummary.total_strength} width={COLUMN_WIDTH} />
//             <Cell text={grandSummary.free_strength} width={COLUMN_WIDTH} />
//             <Cell text={grandSummary.total_amount} width={COLUMN_WIDTH} />
//             <Cell text={grandSummary.paid_amount} width={COLUMN_WIDTH} />
//             <Cell text={grandSummary.paid_strength} width={COLUMN_WIDTH} />
//             <Cell text={grandSummary.waive_off} width={COLUMN_WIDTH} />
//             <Cell text={grandSummary.unpaid_amount} width={COLUMN_WIDTH} />
//             <Cell text={grandSummary.unpaid_strength} width={COLUMN_WIDTH} />
//             <Cell text={grandSummary.paid_percent} width={COLUMN_WIDTH} />
//             <Cell text={grandSummary.unpaid_percent} width={COLUMN_WIDTH} />
//             <Cell
//               text={grandSummary.avg_amount}
//               width={COLUMN_WIDTH}
//               bottomRight
//             />
//           </View>
//         </View>
//       </ScrollView>
//     </View>
//   );
// };

// export default BranchWiseSummaryTable;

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
//     paddingHorizontal: 10,
//     paddingBottom: 10,
//     paddingTop: 5,
//   },
//   headingTxtStyle: {
//     fontWeight: "bold",
//     fontSize: 18,
//     color: colors.black,
//     marginBottom: 10,
//     textAlign: "center",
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
//     paddingHorizontal: moderateScale(6),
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
import { StyleSheet, Text, View, ScrollView } from "react-native";
import { verticalScale, moderateScale, scale } from "react-native-size-matters";
import colors from "../../Utils/Colors";

const RADIUS = 12;
const FIRST_COLUMN_WIDTH = scale(140);
const COLUMN_WIDTH = scale(110);

const BranchWiseSummaryTable = ({
  monthslist = [],
  list = {},
  title = "Branch-Wise Annual Summary",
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

  const getValue = (month, key) => {
    const value = list?.[month]?.[key];
    return value === null || value === undefined ? "-" : value;
  };

  // ✅ Define rows (metrics)
  const rows = [
    { label: "Admission Student", key: "adm_std" },
    { label: "Left Student", key: "left_std" },
    { label: "Total Strength", key: "total_strength" },
    { label: "Free Strength", key: "free_strength" },
    { label: "Total Amount", key: "total_amount" },
    { label: "Paid Amount", key: "paid_amount" },
    { label: "Paid Strength", key: "paid_strength" },
    { label: "Waive Off", key: "waive_off" },
    { label: "Unpaid Amount", key: "unpaid_amount" },
    { label: "Unpaid Strength", key: "unpaid_strength" },
    { label: "Paid %", key: "paid_percent" },
    { label: "Unpaid %", key: "unpaid_percent" },
    { label: "Avg Amount", key: "avg_amount" },
  ];

  return (
    <View style={styles.tableCard}>
      <Text style={styles.headingTxtStyle}>{title}</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          {/* HEADER */}
          <View style={styles.row}>
            <Cell text="Month" width={FIRST_COLUMN_WIDTH} header topLeft />
            {monthslist.map((month, index) => (
              <Cell
                key={month}
                text={month}
                width={COLUMN_WIDTH}
                header
                topRight={index === monthslist.length - 1}
              />
            ))}
          </View>

          {/* ROWS */}
          {rows.map((row, rowIndex) => {
            const zebra = rowIndex % 2 === 0;

            return (
              <View style={styles.row} key={row.key}>
                <Cell
                  text={row.label}
                  width={FIRST_COLUMN_WIDTH}
                  zebra={zebra}
                  bold
                />

                {monthslist.map((month) => (
                  <Cell
                    key={month + row.key}
                    text={getValue(month, row.key)}
                    width={COLUMN_WIDTH}
                    zebra={zebra}
                  />
                ))}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

export default BranchWiseSummaryTable;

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
