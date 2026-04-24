// // import React, { useEffect, useState, useCallback } from "react";
// // import { StyleSheet, Text, View, FlatList, ScrollView } from "react-native";
// // import { useSelector } from "react-redux";

// // import Screen from "../../Component/Screen";
// // import Loader from "../../Component/Loader";
// // import { ConstantStyles } from "../../Utils/ConstantStyles";
// // import { api } from "../../Utils/Api";
// // import QueryHandler from "../../Services/Queries/QueryHandler";
// // import colors from "../../Utils/Colors";
// // import AttendanceTable from "./AttendanceTable";
// // import SearchFilterBar from "../../Component/SearchFilterBar";
// // import TeacherAttendanceFilterModal from "./TeacherAttendanceFilterModal";

// // const TeacherAttendance = () => {
// //   const chairmanData = useSelector((state) => state.auth.chairmanData);

// //   const [visible, setVisible] = useState(false);
// //   const [activeDropdown, setActiveDropdown] = useState(null);

// //   const [tempBranch, setTempBranch] = useState(null);
// //   const [tempDate, setTempDate] = useState("");

// //   const [branch, setBranch] = useState("");
// //   // const [date, setDate] = useState("2026-03-04");
// //   const [date, setDate] = useState("");

// //   const { data: branchesData } = QueryHandler({
// //     key: `${api.getBranchs}-${chairmanData.id}`,
// //     url: api.getBranchs,
// //   });

// //   const { data: sessionsData } = QueryHandler({
// //     key: `${api.getSessions}-${chairmanData.id}`,
// //     url: api.getSessions,
// //   });

// //   const { data, isLoading } = QueryHandler({
// //     key: `${api.getBranchStaffAttendance}-${chairmanData.id}-${branch}-${date}`,
// //     url: api.getBranchStaffAttendance,
// //     data: {
// //       brc_id: branch || "",
// //       date: date,
// //     },
// //   });

// //   const handleApply = () => {
// //     setBranch(tempBranch);
// //     setDate(tempDate);
// //     setVisible(false);
// //   };

// //   const handleReset = () => {
// //     setTempBranch(null);
// //     setTempDate("");
// //   };

// //   return (
// //     <Screen title="Teacher Attendance" backArrow>
// //       <View style={ConstantStyles.mainView}>
// //         <SearchFilterBar
// //           searchText={"Search by Branch Id, Session Id and Date"}
// //           onPress={() => setVisible(true)}
// //           onFilterPress={() => setVisible(true)}
// //         />
// //         <View style={styles.tableCard}>
// //           <ScrollView showsVerticalScrollIndicator={false}>
// //             {data && data?.list && Object.keys(data?.list).length > 0 && (
// //               <AttendanceTable
// //                 list={data?.list}
// //                 grandTotal={data?.grand_total}
// //                 title={"Teacher Attendance"}
// //               />
// //             )}
// //           </ScrollView>
// //           <Loader visible={isLoading} />
// //         </View>
// //       </View>
// //       <TeacherAttendanceFilterModal
// //         visible={visible}
// //         onClose={() => setVisible(false)}
// //         onApply={handleApply}
// //         onReset={handleReset}
// //         activeDropdown={activeDropdown}
// //         setActiveDropdown={setActiveDropdown}
// //         tempBranch={tempBranch}
// //         setTempBranch={setTempBranch}
// //         tempDate={tempDate}
// //         setTempDate={setTempDate}
// //         branches={branchesData?.branchlist || []}
// //         sessions={sessionsData?.sessionlist || []}
// //       />
// //     </Screen>
// //   );
// // };

// // export default TeacherAttendance;

// // const styles = StyleSheet.create({
// //   tableCard: {
// //     backgroundColor: colors.white,
// //     flex: 1,
// //   },
// //   flex: {
// //     flex: 1,
// //   },
// // });

// import React, { useState } from "react";
// import {
//   StyleSheet,
//   Text,
//   View,
//   FlatList,
//   ScrollView,
//   TouchableOpacity,
// } from "react-native";
// import { useSelector } from "react-redux";
// import MaterialIcons from "react-native-vector-icons/MaterialIcons";
// import { Calendar } from "react-native-calendars";

// import Screen from "../../Component/Screen";
// import Loader from "../../Component/Loader";
// import { ConstantStyles } from "../../Utils/ConstantStyles";
// import { api } from "../../Utils/Api";
// import QueryHandler from "../../Services/Queries/QueryHandler";
// import colors from "../../Utils/Colors";
// import AttendanceTable from "./AttendanceTable";
// import SearchFilterBar from "../../Component/SearchFilterBar";

// const TeacherAttendance = () => {
//   const chairmanData = useSelector((state) => state.auth.chairmanData);

//   const [activeDropdown, setActiveDropdown] = useState(null);

//   const [tempBranch, setTempBranch] = useState(null);
//   const [tempDate, setTempDate] = useState("");

//   const [branch, setBranch] = useState("");
//   const [date, setDate] = useState("");

//   const { data: branchesData } = QueryHandler({
//     key: `${api.getBranchs}-${chairmanData.id}`,
//     url: api.getBranchs,
//   });

//   const { data, isLoading } = QueryHandler({
//     key: `${api.getBranchStaffAttendance}-${chairmanData.id}-${branch}-${date}`,
//     url: api.getBranchStaffAttendance,
//     data: {
//       brc_id: branch || "",
//       date: date,
//     },
//   });

//   const handleApply = () => {
//     setBranch(tempBranch);
//     setDate(tempDate);
//     setActiveDropdown(null);
//   };

//   const handleReset = () => {
//     setTempBranch(null);
//     setTempDate("");
//     setBranch("");
//     setDate("");
//   };

//   const getLabel = (list, id, key) => list?.find((i) => i.id === id)?.[key];

//   const renderItem = (item, selectedValue, onSelect, key) => (
//     <TouchableOpacity
//       style={[styles.item, selectedValue === item.id && styles.selectedItem]}
//       onPress={() => {
//         onSelect(item.id);
//         setActiveDropdown(null);
//       }}
//     >
//       <Text
//         style={[
//           styles.itemText,
//           selectedValue === item.id && styles.selectedItemText,
//         ]}
//       >
//         {item[key]}
//       </Text>
//       {selectedValue === item.id && <Text style={styles.checkmark}>✓</Text>}
//     </TouchableOpacity>
//   );

//   return (
//     <Screen title="Teacher Attendance" backArrow>
//       <View style={ConstantStyles.mainView}>
//         {/* 🔥 INLINE FILTER BOX */}
//         <View style={styles.filterBox}>
//           {/* BRANCH */}
//           <TouchableOpacity
//             style={styles.button}
//             onPress={() =>
//               setActiveDropdown(activeDropdown === "branch" ? null : "branch")
//             }
//           >
//             <View style={styles.buttonContent}>
//               <Text style={styles.buttonValue}>
//                 {getLabel(branchesData?.branchlist, tempBranch, "name") ||
//                   "Select Branch"}
//               </Text>
//               <MaterialIcons name="arrow-drop-down" size={22} />
//             </View>
//           </TouchableOpacity>

//           {activeDropdown === "branch" && (
//             <View style={styles.dropdown}>
//               <FlatList
//                 data={branchesData?.branchlist || []}
//                 keyExtractor={(i) => i.id.toString()}
//                 renderItem={({ item }) =>
//                   renderItem(item, tempBranch, setTempBranch, "name")
//                 }
//               />
//             </View>
//           )}

//           {/* DATE */}
//           <TouchableOpacity
//             style={styles.button}
//             onPress={() =>
//               setActiveDropdown(activeDropdown === "date" ? null : "date")
//             }
//           >
//             <View style={styles.buttonContent}>
//               <Text style={styles.buttonValue}>
//                 {tempDate || "Select Date"}
//               </Text>
//               <MaterialIcons name="date-range" size={22} />
//             </View>
//           </TouchableOpacity>

//           {activeDropdown === "date" && (
//             <View style={styles.calendarBox}>
//               <Calendar
//                 onDayPress={(day) => {
//                   setTempDate(day.dateString);
//                   setActiveDropdown(null);
//                 }}
//                 markedDates={{
//                   [tempDate]: {
//                     selected: true,
//                     selectedColor: colors.darkRed,
//                   },
//                 }}
//               />
//             </View>
//           )}

//           {/* ACTIONS */}
//           <View style={styles.actionRow}>
//             <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
//               <Text style={styles.resetButtonText}>Reset</Text>
//             </TouchableOpacity>

//             <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
//               <Text style={styles.applyButtonText}>Apply</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* TABLE */}
//         <View style={styles.tableCard}>
//           <ScrollView showsVerticalScrollIndicator={false}>
//             {data?.list && Object.keys(data?.list).length > 0 && (
//               <AttendanceTable
//                 list={data?.list}
//                 grandTotal={data?.grand_total}
//                 title={"Teacher Attendance"}
//               />
//             )}
//           </ScrollView>

//           <Loader visible={isLoading} />
//         </View>
//       </View>
//     </Screen>
//   );
// };

// export default TeacherAttendance;

// const styles = StyleSheet.create({
//   filterBox: {
//     backgroundColor: "#fff",
//     padding: 12,
//     marginBottom: 10,
//     borderRadius: 20,
//     marginTop: 10,
//     // borderWidth: 1,
//     // borderColor: "#eee",
//   },

//   button: {
//     backgroundColor: "#f5f5f5",
//     borderRadius: 10,
//     paddingHorizontal: 15,
//     paddingVertical: 14,
//     marginBottom: 8,
//     borderWidth: 1,
//     borderColor: "#e0e0e0",
//   },

//   buttonContent: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },

//   buttonValue: {
//     fontSize: 14,
//     color: colors.black,
//   },

//   dropdown: {
//     maxHeight: 160,
//     borderWidth: 1,
//     borderColor: "#e0e0e0",
//     borderRadius: 10,
//     backgroundColor: "#fff",
//     marginBottom: 10,
//     overflow: "hidden",
//   },

//   calendarBox: {
//     borderWidth: 1,
//     borderColor: "#e0e0e0",
//     borderRadius: 10,
//     marginBottom: 10,
//     overflow: "hidden",
//   },

//   item: {
//     padding: 15,
//     flexDirection: "row",
//     justifyContent: "space-between",
//     borderBottomWidth: 1,
//     borderColor: "#eee",
//   },

//   selectedItem: {
//     backgroundColor: "#e8f0fe",
//   },

//   itemText: {
//     fontSize: 15,
//     color: "#333",
//   },

//   selectedItemText: {
//     color: colors.darkRed,
//     fontWeight: "600",
//   },

//   checkmark: {
//     color: colors.darkRed,
//     fontWeight: "700",
//   },

//   actionRow: {
//     flexDirection: "row",
//     gap: 10,
//     marginTop: 10,
//   },

//   resetButton: {
//     flex: 1,
//     borderWidth: 1.5,
//     borderColor: colors.darkRed,
//     borderRadius: 10,
//     paddingVertical: 14,
//     alignItems: "center",
//   },

//   resetButtonText: {
//     color: colors.darkRed,
//     fontWeight: "600",
//   },

//   applyButton: {
//     flex: 1,
//     backgroundColor: colors.darkRed,
//     borderRadius: 10,
//     paddingVertical: 14,
//     alignItems: "center",
//   },

//   applyButtonText: {
//     color: "#fff",
//     fontWeight: "600",
//   },

//   tableCard: {
//     backgroundColor: colors.white,
//     flex: 1,
//   },
// });

import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ScrollView,
  TouchableOpacity,
  Modal,
} from "react-native";
import { useSelector } from "react-redux";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { Calendar } from "react-native-calendars";

import Screen from "../../Component/Screen";
import Loader from "../../Component/Loader";
import { ConstantStyles } from "../../Utils/ConstantStyles";
import { api } from "../../Utils/Api";
import QueryHandler from "../../Services/Queries/QueryHandler";
import colors from "../../Utils/Colors";
import AttendanceTable from "./AttendanceTable";
import Ionicons from "react-native-vector-icons/Ionicons";
import NoData from "../../Component/NoData";

const TeacherAttendance = () => {
  const chairmanData = useSelector((state) => state.auth.chairmanData);

  const [activeDropdown, setActiveDropdown] = useState(null);

  const [tempBranch, setTempBranch] = useState(null);
  const [tempDate, setTempDate] = useState("");

  const [branch, setBranch] = useState("");
  const [date, setDate] = useState("");

  const { data: branchesData } = QueryHandler({
    key: `${api.getBranchs}-${chairmanData.id}`,
    url: api.getBranchs,
  });

  const { data, isLoading } = QueryHandler({
    key: `${api.getBranchStaffAttendance}-${chairmanData.id}-${branch}-${date}`,
    url: api.getBranchStaffAttendance,
    data: {
      brc_id: branch || "",
      date: date,
    },
  });

  const getLabel = (list, id, key) => list?.find((i) => i.id === id)?.[key];

  const handleApply = () => {
    setBranch(tempBranch);
    setDate(tempDate);
    setActiveDropdown(null);
  };

  const handleReset = () => {
    setTempBranch(null);
    setTempDate("");
    setBranch("");
    setDate("");
  };

  const renderItem = (item, selectedValue, onSelect, key) => (
    <TouchableOpacity
      style={[styles.item, selectedValue === item.id && styles.selectedItem]}
      onPress={() => {
        onSelect(item.id);
        setActiveDropdown(null);
      }}
    >
      <Text
        style={[
          styles.itemText,
          selectedValue === item.id && styles.selectedItemText,
        ]}
      >
        {item[key]}
      </Text>
      {selectedValue === item.id && <Text style={styles.checkmark}>✓</Text>}
    </TouchableOpacity>
  );

  return (
    <Screen title="Teacher Attendance" backArrow>
      <View style={ConstantStyles.mainView}>
        {/* FILTER BOX */}
        <View style={styles.filterBox}>
          {/* BRANCH */}
          <TouchableOpacity
            style={styles.button}
            onPress={() => setActiveDropdown("branch")}
          >
            <View style={styles.buttonContent}>
              <Text style={styles.buttonValue}>
                {getLabel(branchesData?.branchlist, tempBranch, "name") ||
                  "Select Branch"}
              </Text>
              <MaterialIcons name="arrow-drop-down" size={22} />
            </View>
          </TouchableOpacity>

          {/* DATE */}
          <TouchableOpacity
            style={styles.button}
            onPress={() => setActiveDropdown("date")}
          >
            <View style={styles.buttonContent}>
              <Text style={styles.buttonValue}>
                {tempDate || "Select Date"}
              </Text>
              <MaterialIcons name="date-range" size={22} />
            </View>
          </TouchableOpacity>

          {/* ACTIONS */}
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
              <Text style={styles.resetButtonText}>Reset</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
              <Text style={styles.applyButtonText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* TABLE */}
        <View style={styles.tableCard}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {!isLoading && data?.list?.length === 0 ? (
              <NoData />
            ) : (
              <>
                {data?.list && Object.keys(data?.list).length > 0 && (
                  <AttendanceTable
                    list={data?.list}
                    grandTotal={data?.grand_total}
                    title={"Teacher Attendance"}
                  />
                )}
              </>
            )}
            {/* {data?.list && Object.keys(data?.list).length > 0 && (
              <AttendanceTable
                list={data?.list}
                grandTotal={data?.grand_total}
                title={"Teacher Attendance"}
              />
            )} */}
          </ScrollView>

          <Loader visible={isLoading} />
        </View>

        {/* ================= MODAL ================= */}
        <Modal
          visible={activeDropdown !== null}
          transparent
          animationType="fade"
          onRequestClose={() => setActiveDropdown(null)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setActiveDropdown(null)}
          >
            <View style={styles.modalBox}>
              {/* HEADER TITLE */}
              <Text style={styles.modalTitle}>
                {activeDropdown === "branch"
                  ? "Select Branch"
                  : activeDropdown === "session"
                  ? "Select Session"
                  : "Select Date"}
              </Text>

              <TouchableOpacity
                onPress={() => setActiveDropdown(null)}
                style={styles.closeButton}
              >
                <Ionicons
                  name="close-circle-outline"
                  size={28}
                  color={colors.darkRed}
                />
              </TouchableOpacity>

              {/* BRANCH */}
              {activeDropdown === "branch" && (
                <FlatList
                  data={branchesData?.branchlist || []}
                  keyExtractor={(i) => i.id.toString()}
                  renderItem={({ item }) =>
                    renderItem(item, tempBranch, setTempBranch, "name")
                  }
                />
              )}

              {/* SESSION */}
              {activeDropdown === "session" && (
                <FlatList
                  data={sessionsData?.sessionlist || []}
                  keyExtractor={(i) => i.id.toString()}
                  renderItem={({ item }) =>
                    renderItem(item, tempSession, setTempSession, "session")
                  }
                />
              )}

              {/* DATE */}
              {activeDropdown === "date" && (
                <Calendar
                  onDayPress={(day) => {
                    setTempDate(day.dateString);
                    setActiveDropdown(null);
                  }}
                  markedDates={{
                    [tempDate]: {
                      selected: true,
                      selectedColor: colors.darkRed,
                    },
                  }}
                  theme={{
                    arrowColor: colors.darkRed,
                    monthTextColor: colors.darkRed,
                    textMonthFontSize: 20,
                    textMonthFontWeight: "bold",
                    textSectionTitleColor: colors.darkRed,
                    textDayHeaderFontSize: 14,
                    textDayHeaderFontWeight: "bold",
                    textDayFontWeight: "bold",
                    todayTextColor: colors.darkRed,
                  }}
                />
              )}
            </View>
          </TouchableOpacity>
        </Modal>
      </View>
    </Screen>
  );
};

export default TeacherAttendance;

const styles = StyleSheet.create({
  filterBox: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },

  tableCard: {
    backgroundColor: colors.white,
    flex: 1,
    marginTop: 10,
  },

  button: {
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },

  buttonContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  buttonValue: {
    fontSize: 14,
    color: colors.black,
  },

  item: {
    padding: 15,
    borderBottomWidth: 1,
    borderColor: "#eee",
    flexDirection: "row",
    justifyContent: "space-between",
  },

  selectedItem: {
    backgroundColor: "#e8f0fe",
  },

  itemText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "black",
  },

  selectedItemText: {
    color: colors.darkRed,
    fontWeight: "600",
  },

  checkmark: {
    color: colors.darkRed,
  },

  actionRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10,
  },

  resetButton: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: colors.darkRed,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },

  applyButton: {
    flex: 1,
    backgroundColor: colors.darkRed,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },

  resetButtonText: {
    color: colors.darkRed,
    fontWeight: "600",
  },

  applyButtonText: {
    color: "#fff",
    fontWeight: "600",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 20,
  },

  modalBox: {
    backgroundColor: "#fff",
    borderRadius: 12,
    maxHeight: "60%",
    padding: 10,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: colors.black,
    textAlign: "center",
  },

  doneButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
  closeButton: {
    position: "absolute",
    right: 12,
    top: 12,
  },
});
