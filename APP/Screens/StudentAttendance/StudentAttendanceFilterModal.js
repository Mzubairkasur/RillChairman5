// import React from "react";
// import {
//   View,
//   Text,
//   Modal,
//   TouchableOpacity,
//   FlatList,
//   StyleSheet,
// } from "react-native";
// import { Calendar } from "react-native-calendars";
// import colors from "../../Utils/Colors";
// import Ionicons from "react-native-vector-icons/Ionicons";
// import Feather from "react-native-vector-icons/Feather";
// import MaterialIcons from "react-native-vector-icons/MaterialIcons";

// const StudentAttendanceFilterModal = ({
//   visible,
//   onClose,
//   onApply,
//   onReset,
//   activeDropdown,
//   setActiveDropdown,
//   tempBranch,
//   setTempBranch,
//   tempSession,
//   setTempSession,
//   tempDate,
//   setTempDate,
//   branches,
//   sessions,
// }) => {
//   const renderItem = (item, selectedValue, onSelect, labelKey) => (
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
//         {item[labelKey]}
//       </Text>
//       {selectedValue === item.id && <Text style={styles.checkmark}>✓</Text>}
//     </TouchableOpacity>
//   );

//   const getLabel = (list, id, key) => list.find((i) => i.id === id)?.[key];

//   const getTitle = () => {
//     if (activeDropdown === "branch") return "Select Branch";
//     if (activeDropdown === "session") return "Select Session";
//     if (activeDropdown === "date") return "Select Date";
//     return "Filters";
//   };

//   return (
//     <Modal visible={visible} transparent animationType="slide">
//       <View style={styles.overlay}>
//         <View style={styles.modal}>
//           {/* HEADER */}
//           <View style={styles.header}>
//             <View style={styles.headerLeft}>
//               {activeDropdown && (
//                 <TouchableOpacity
//                   style={styles.backButton}
//                   onPress={() => setActiveDropdown(null)}
//                 >
//                   <Feather
//                     name="arrow-left"
//                     size={24}
//                     color={colors.darkRed}
//                     style={styles.backIcon}
//                   />
//                   {/* <Text style={styles.back}> Back</Text> */}
//                 </TouchableOpacity>
//               )}
//             </View>

//             <Text style={styles.title}>{getTitle()}</Text>

//             {!activeDropdown && (
//               <TouchableOpacity onPress={onClose}>
//                 <Ionicons
//                   name="close-circle-outline"
//                   size={28}
//                   color={colors.darkRed}
//                 />
//               </TouchableOpacity>
//             )}
//           </View>

//           {/* MAIN */}
//           {!activeDropdown && (
//             <>
//               {/* Branch */}
//               <TouchableOpacity
//                 style={styles.button}
//                 onPress={() => setActiveDropdown("branch")}
//               >
//                 <View style={styles.buttonContent}>
//                   <Text style={styles.buttonValue}>
//                     {getLabel(branches, tempBranch, "name") || "Select Branch"}
//                   </Text>
//                   <MaterialIcons name="arrow-drop-down" size={22} />
//                 </View>
//               </TouchableOpacity>

//               {/* Session */}
//               <TouchableOpacity
//                 style={styles.button}
//                 onPress={() => setActiveDropdown("session")}
//               >
//                 <View style={styles.buttonContent}>
//                   <Text style={styles.buttonValue}>
//                     {getLabel(sessions, tempSession, "session") ||
//                       "Select Session"}
//                   </Text>
//                   <MaterialIcons name="arrow-drop-down" size={22} />
//                 </View>
//               </TouchableOpacity>

//               {/* Date */}
//               <TouchableOpacity
//                 style={styles.button}
//                 onPress={() => setActiveDropdown("date")}
//               >
//                 <View style={styles.buttonContent}>
//                   <Text style={styles.buttonValue}>
//                     {tempDate || "Select Date"}
//                   </Text>
//                   <MaterialIcons name="date-range" size={22} />
//                 </View>
//               </TouchableOpacity>

//               {/* Actions */}
//               <View style={styles.actionRow}>
//                 <TouchableOpacity style={styles.resetButton} onPress={onReset}>
//                   <Text style={styles.resetButtonText}>Reset</Text>
//                 </TouchableOpacity>

//                 <TouchableOpacity style={styles.applyButton} onPress={onApply}>
//                   <Text style={styles.applyButtonText}>Apply</Text>
//                 </TouchableOpacity>
//               </View>
//             </>
//           )}

//           {/* Branch List */}
//           {activeDropdown === "branch" && (
//             <FlatList
//               data={branches}
//               keyExtractor={(item) => item.id}
//               renderItem={({ item }) =>
//                 renderItem(item, tempBranch, setTempBranch, "name")
//               }
//             />
//           )}

//           {/* Session List */}
//           {activeDropdown === "session" && (
//             <FlatList
//               data={sessions}
//               keyExtractor={(item) => item.id}
//               renderItem={({ item }) =>
//                 renderItem(item, tempSession, setTempSession, "session")
//               }
//             />
//           )}

//           {/* Calendar */}
//           {activeDropdown === "date" && (
//             <Calendar
//               onDayPress={(day) => {
//                 setTempDate(day.dateString);
//                 setActiveDropdown(null);
//               }}
//               markedDates={{
//                 [tempDate]: {
//                   selected: true,
//                   selectedColor: colors.darkRed,
//                 },
//               }}
//               renderArrow={(direction) => (
//                 <Ionicons
//                   name={
//                     direction === "left" ? "chevron-back" : "chevron-forward"
//                   }
//                   size={24}
//                   color={colors.darkRed}
//                 />
//               )}
//               theme={{
//                 arrowColor: colors.primary,
//                 monthTextColor: colors.darkRed,
//                 textMonthFontSize: 20,
//                 textMonthFontWeight: "bold",
//                 textSectionTitleColor: colors.darkRed,
//                 textDayHeaderFontSize: 14,
//                 textDayHeaderFontWeight: "bold",
//                 textDayFontWeight: "bold",
//                 todayTextColor: colors.darkRed,
//               }}
//             />
//           )}
//         </View>
//       </View>
//     </Modal>
//   );
// };

// export default StudentAttendanceFilterModal;

// const styles = StyleSheet.create({
//   overlay: {
//     flex: 1,
//     backgroundColor: "rgba(0,0,0,0.5)",
//     justifyContent: "flex-end",
//     alignItems: "center",
//   },
//   modal: {
//     width: "100%",
//     backgroundColor: "#fff",
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     padding: 20,
//     maxHeight: "70%",
//     paddingBottom: 34,
//   },
//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 15,
//   },
//   headerLeft: { zIndex: 1 },
//   title: {
//     fontSize: 17,
//     fontWeight: "600",
//     color: "#333",
//     position: "absolute",
//     textAlign: "center",
//     left: 0,
//     right: 0,
//   },

//   backButton: {
//     flexDirection: "row",
//     alignItems: "center",
//   },

//   backIcon: {
//     marginTop: 2,
//   },

//   back: {
//     fontSize: 16,
//     color: colors.black,
//     fontWeight: "bold",
//   },

//   button: {
//     backgroundColor: "#f5f5f5",
//     borderRadius: 10,
//     paddingHorizontal: 15,
//     paddingRight: 10,
//     paddingVertical: 14,
//     marginBottom: 10,
//     borderWidth: 1,
//     borderColor: "#e0e0e0",
//   },

//   input: {
//     backgroundColor: "#f5f5f5",
//     borderRadius: 10,
//     paddingHorizontal: 15,
//     paddingRight: 10,
//     paddingVertical: 14,
//     marginBottom: 10,
//     borderWidth: 1,
//     borderColor: "#e0e0e0",
//     height: 50,
//     color: colors.black,
//   },
//   buttonContent: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },
//   buttonValue: { fontSize: 14, color: colors.black },
//   buttonValueSelected: {
//     color: colors.darkRed,
//     fontWeight: "600",
//   },
//   arrow: { fontSize: 20, color: colors.black },

//   actionRow: {
//     flexDirection: "row",
//     gap: 10,
//     marginTop: 6,
//   },
//   resetButton: {
//     flex: 1,
//     borderRadius: 10,
//     paddingVertical: 14,
//     alignItems: "center",
//     borderWidth: 1.5,
//     borderColor: colors.darkRed,
//   },
//   resetButtonText: {
//     color: colors.darkRed,
//     fontSize: 16,
//     fontWeight: "600",
//   },
//   applyButton: {
//     flex: 1,
//     backgroundColor: colors.darkRed,
//     borderRadius: 10,
//     paddingVertical: 14,
//     alignItems: "center",
//     borderWidth: 1.5,
//     borderColor: colors.darkRed,
//   },

//   applyButtonText: {
//     color: colors.white,
//     fontWeight: "bold",
//   },
//   applyButtonDisabled: {
//     backgroundColor: "#b0c8f0",
//   },
//   applyButtonText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "600",
//   },

//   item: {
//     padding: 15,
//     borderBottomWidth: 1,
//     borderColor: "#eee",
//     flexDirection: "row",
//     justifyContent: "space-between",
//   },
//   selectedItem: { backgroundColor: "#e8f0fe" },
//   itemText: { fontSize: 16, color: "#333" },
//   selectedItemText: {
//     color: colors.darkRed,
//     fontWeight: "600",
//   },
//   checkmark: {
//     color: colors.darkRed,
//     fontSize: 16,
//     fontWeight: "700",
//   },
// });

import React from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import { Calendar } from "react-native-calendars";
import colors from "../../Utils/Colors";
import Ionicons from "react-native-vector-icons/Ionicons";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

const StudentAttendanceFilterModal = ({
  visible,
  onClose,
  onApply,
  onReset,
  activeDropdown,
  setActiveDropdown,
  tempBranch,
  setTempBranch,
  tempSession,
  setTempSession,
  tempDate,
  setTempDate,
  branches,
  sessions,
}) => {
  const renderItem = (item, selectedValue, onSelect, labelKey) => (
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
        {item[labelKey]}
      </Text>
      {selectedValue === item.id && <Text style={styles.checkmark}>✓</Text>}
    </TouchableOpacity>
  );

  const getLabel = (list, id, key) => list.find((i) => i.id === id)?.[key];

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.title}>Filters</Text>

            <TouchableOpacity onPress={onClose}>
              <Ionicons
                name="close-circle-outline"
                size={28}
                color={colors.darkRed}
              />
            </TouchableOpacity>
          </View>

          {/* Branch */}
          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              setActiveDropdown(activeDropdown === "branch" ? null : "branch")
            }
          >
            <View style={styles.buttonContent}>
              <Text style={styles.buttonValue}>
                {getLabel(branches, tempBranch, "name") || "Select Branch"}
              </Text>
              <MaterialIcons name="arrow-drop-down" size={22} />
            </View>
          </TouchableOpacity>

          {activeDropdown === "branch" && (
            <View style={styles.dropdown}>
              <FlatList
                data={branches}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) =>
                  renderItem(item, tempBranch, setTempBranch, "name")
                }
              />
            </View>
          )}

          {/* Session */}
          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              setActiveDropdown(activeDropdown === "session" ? null : "session")
            }
          >
            <View style={styles.buttonContent}>
              <Text style={styles.buttonValue}>
                {getLabel(sessions, tempSession, "session") || "Select Session"}
              </Text>
              <MaterialIcons name="arrow-drop-down" size={22} />
            </View>
          </TouchableOpacity>

          {activeDropdown === "session" && (
            <View style={styles.dropdown}>
              <FlatList
                data={sessions}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) =>
                  renderItem(item, tempSession, setTempSession, "session")
                }
              />
            </View>
          )}

          {/* Date */}
          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              setActiveDropdown(activeDropdown === "date" ? null : "date")
            }
          >
            <View style={styles.buttonContent}>
              <Text style={styles.buttonValue}>
                {tempDate || "Select Date"}
              </Text>
              <MaterialIcons name="date-range" size={22} />
            </View>
          </TouchableOpacity>

          {activeDropdown === "date" && (
            <View style={styles.calendarDropdown}>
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
                renderArrow={(direction) => (
                  <Ionicons
                    name={
                      direction === "left" ? "chevron-back" : "chevron-forward"
                    }
                    size={24}
                    color={colors.darkRed}
                  />
                )}
                theme={{
                  monthTextColor: colors.darkRed,
                  textMonthFontSize: 18,
                  textMonthFontWeight: "bold",
                  todayTextColor: colors.darkRed,
                }}
              />
            </View>
          )}

          {/* Actions */}
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.resetButton} onPress={onReset}>
              <Text style={styles.resetButtonText}>Reset</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.applyButton} onPress={onApply}>
              <Text style={styles.applyButtonText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default StudentAttendanceFilterModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modal: {
    width: "100%",
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: "80%",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
    color: "#333",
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

  dropdown: {
    maxHeight: 150,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 10,
    marginBottom: 10,
    overflow: "hidden",
  },

  calendarDropdown: {
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    marginBottom: 10,
    overflow: "hidden",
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
    color: "#333",
  },

  selectedItemText: {
    color: colors.darkRed,
    fontWeight: "600",
  },

  checkmark: {
    color: colors.darkRed,
    fontWeight: "700",
  },

  actionRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10,
  },

  resetButton: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: colors.darkRed,
  },

  resetButtonText: {
    color: colors.darkRed,
    fontSize: 16,
    fontWeight: "600",
  },

  applyButton: {
    flex: 1,
    backgroundColor: colors.darkRed,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },

  applyButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
