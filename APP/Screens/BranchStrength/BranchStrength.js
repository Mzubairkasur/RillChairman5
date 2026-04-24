// // // import React, { useEffect, useState, useCallback } from "react";
// // // import { StyleSheet, Text, View, FlatList, ScrollView } from "react-native";
// // // import { useSelector } from "react-redux";

// // // import Screen from "../../Component/Screen";
// // // import Loader from "../../Component/Loader";
// // // import { ConstantStyles } from "../../Utils/ConstantStyles";
// // // import { api } from "../../Utils/Api";
// // // import QueryHandler from "../../Services/Queries/QueryHandler";
// // // import colors from "../../Utils/Colors";
// // // import BranchStrengthTable from "./BranchStrengthTable";

// // // const BranchStrength = () => {
// // //   const chairmanData = useSelector((state) => state.auth.chairmanData);

// // //   const { data, isLoading, isFetching } = QueryHandler({
// // //     key: `${api.getBranchStrength}-${chairmanData.id}`,
// // //     url: api.getBranchStrength,
// // //     data: {
// // //       brc_id: "",
// // //       session_id: "",
// // //     },
// // //   });
// // //   return (
// // //     <Screen title="Branch Strength" backArrow>
// // //       <View style={ConstantStyles.mainView}>
// // //         <View style={styles.tableCard}>
// // //           <ScrollView showsVerticalScrollIndicator={false}>
// // //             {data && data?.list && Object.keys(data?.list).length > 0 && (
// // //               <BranchStrengthTable
// // //                 list={data?.list}
// // //                 grandTotal={data?.grand_total}
// // //               />
// // //             )}
// // //           </ScrollView>
// // //           <Loader visible={isLoading} />
// // //         </View>
// // //       </View>
// // //     </Screen>
// // //   );
// // // };

// // // export default BranchStrength;

// // // const styles = StyleSheet.create({
// // //   tableCard: {
// // //     backgroundColor: colors.white,
// // //     flex: 1,
// // //   },
// // //   flex: {
// // //     flex: 1,
// // //   },
// // // });

// // import React, { useEffect, useState } from "react";
// // import {
// //   View,
// //   Text,
// //   Modal,
// //   TouchableOpacity,
// //   FlatList,
// //   StyleSheet,
// // } from "react-native";
// // import { useSelector } from "react-redux";

// // import Screen from "../../Component/Screen";
// // import Loader from "../../Component/Loader";
// // import { ConstantStyles } from "../../Utils/ConstantStyles";
// // import { api } from "../../Utils/Api";
// // import QueryHandler from "../../Services/Queries/QueryHandler";
// // import colors from "../../Utils/Colors";
// // import BranchStrengthTable from "./BranchStrengthTable";
// // import Icon from "react-native-vector-icons/Ionicons";
// // import SearchFilterBar from "../../Component/SearchFilterBar";
// // import BranchFilterModal from "./BranchFilterModal";

// // const BranchStrength = () => {
// //   const chairmanData = useSelector((state) => state.auth.chairmanData);

// //   // Fetch Branch Strength with filters
// //   const { data: branches, isLoading: branchLoading } = QueryHandler({
// //     key: `${api.getBranchs}-${chairmanData.id}-${selectedBranch}-${selectedSession}`,
// //     url: api.getBranchs,
// //   });

// //   // Fetch Branch Strength with filters
// //   const { data: sessions, isLoading: sessionsLoading } = QueryHandler({
// //     key: `${api.getSessions}-${chairmanData.id}-${selectedBranch}-${selectedSession}`,
// //     url: api.getSessions,
// //   });

// //   // Fetch Branch Strength with filters
// //   const { data, isLoading } = QueryHandler({
// //     key: `${api.getBranchStrength}-${chairmanData.id}-${selectedBranch}-${selectedSession}`,
// //     url: api.getBranchStrength,
// //     data: {
// //       brc_id: selectedBranch || "",
// //       session_id: selectedSession || "",
// //     },
// //   });

// //   // New Filter Modal state
// //   const [visible, setVisible] = useState(false);
// //   const [activeDropdown, setActiveDropdown] = useState(null);

// //   const [tempHobby, setTempHobby] = useState(null);
// //   const [tempGender, setTempGender] = useState(null);

// //   const [appliedHobby, setAppliedHobby] = useState(null);
// //   const [appliedGender, setAppliedGender] = useState(null);

// //   const hobbies = ["Reading", "Gaming", "Traveling", "Sports", "Music"];
// //   const genders = ["Male", "Female", "Other"];

// //   const openModal = () => {
// //     setTempHobby(appliedHobby);
// //     setTempGender(appliedGender);
// //     setActiveDropdown(null);
// //     setVisible(true);
// //   };

// //   const handleApply = () => {
// //     setAppliedHobby(tempHobby);
// //     setAppliedGender(tempGender);
// //     setVisible(false);
// //   };

// //   const handleReset = () => {
// //     setTempHobby(null);
// //     setTempGender(null);
// //   };

// //   const handleClose = () => {
// //     setVisible(false);
// //   };

// //   // New Filter Modal state

// //   return (
// //     <Screen title="Branch Strength" backArrow>
// //       <View style={ConstantStyles.mainView}>
// //         <SearchFilterBar
// //           onPress={() => {
// //             console.log("Open Search Screen");
// //           }}
// //           onFilterPress={() => {
// //             console.log("Open Filter Modal");
// //           }}
// //         />
// //         {/* Open Filter Button */}
// //         <TouchableOpacity
// //           style={styles.openBtn}
// //           onPress={() => setModalVisible(true)}
// //         >
// //           <Text style={{ color: "#fff", fontWeight: "bold" }}>Filter</Text>
// //         </TouchableOpacity>

// //         {/* Branch Strength Table */}
// //         <View style={styles.tableCard}>
// //           {data && data?.list && Object.keys(data?.list).length > 0 && (
// //             <BranchStrengthTable
// //               list={data?.list}
// //               grandTotal={data?.grand_total}
// //             />
// //           )}
// //           <Loader visible={isLoading} />
// //         </View>
// //       </View>

// //       {/* Filter Modal */}
// //       <BranchFilterModal
// //         visible={visible}
// //         onClose={handleClose}
// //         onApply={handleApply}
// //         tempHobby={tempHobby}
// //         setTempHobby={setTempHobby}
// //         tempGender={tempGender}
// //         setTempGender={setTempGender}
// //         activeDropdown={activeDropdown}
// //         setActiveDropdown={setActiveDropdown}
// //         hobbies={hobbies}
// //         genders={genders}
// //         onReset={handleReset}
// //       />
// //     </Screen>
// //   );
// // };

// // export default BranchStrength;

// // const styles = StyleSheet.create({
// //   tableCard: {
// //     backgroundColor: colors.white,
// //     flex: 1,
// //     marginTop: 10,
// //   },
// //   openBtn: {
// //     backgroundColor: "#007bff",
// //     padding: 12,
// //     borderRadius: 25,
// //     marginBottom: 10,
// //     alignSelf: "center",
// //   },

// // });

// import React, { useState } from "react";
// import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
// import { useSelector } from "react-redux";

// import Screen from "../../Component/Screen";
// import Loader from "../../Component/Loader";
// import { ConstantStyles } from "../../Utils/ConstantStyles";
// import { api } from "../../Utils/Api";
// import QueryHandler from "../../Services/Queries/QueryHandler";
// import colors from "../../Utils/Colors";
// import BranchStrengthTable from "./BranchStrengthTable";
// import SearchFilterBar from "../../Component/SearchFilterBar";
// import BranchFilterModal from "./BranchFilterModal";

// const BranchStrength = () => {
//   const chairmanData = useSelector((state) => state.auth.chairmanData);

//   // ✅ Applied filters
//   const [selectedBranch, setSelectedBranch] = useState(null);
//   const [selectedSession, setSelectedSession] = useState(null);

//   // ✅ Modal states
//   const [visible, setVisible] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);

//   const [tempBranch, setTempBranch] = useState(null);
//   const [tempSession, setTempSession] = useState(null);

//   // ✅ Fetch branches
//   const { data: branches } = QueryHandler({
//     key: `${api.getBranchs}-${chairmanData.id}`,
//     url: api.getBranchs,
//   });

//   // ✅ Fetch sessions
//   const { data: sessions } = QueryHandler({
//     key: `${api.getSessions}-${chairmanData.id}`,
//     url: api.getSessions,
//   });

//   // ✅ Fetch strength data
//   const { data, isLoading } = QueryHandler({
//     key: `${api.getBranchStrength}-${chairmanData.id}-${selectedBranch}-${selectedSession}`,
//     url: api.getBranchStrength,
//     data: {
//       brc_id: selectedBranch || "",
//       session_id: selectedSession || "",
//     },
//   });

//   // 🔹 Open modal
//   const openModal = () => {
//     setTempBranch(selectedBranch);
//     setTempSession(selectedSession);
//     setActiveDropdown(null);
//     setVisible(true);
//   };

//   // 🔹 Apply filter
//   const handleApply = () => {
//     setSelectedBranch(tempBranch);
//     setSelectedSession(tempSession);
//     setVisible(false);
//   };

//   const handleReset = () => {
//     setTempBranch(null);
//     setTempSession(null);
//   };

//   return (
//     <Screen title="Branch Strength" backArrow>
//       <View style={ConstantStyles.mainView}>
//         <SearchFilterBar
//           title={"Search by Branch Id or Session Id"}
//           onPress={openModal}
//           onFilterPress={openModal}
//         />

//         {/* Table */}
//         <View style={styles.tableCard}>
//           {data?.list && (
//             <BranchStrengthTable
//               list={data?.list}
//               grandTotal={data?.grand_total}
//             />
//           )}
//           <Loader visible={isLoading} />
//         </View>
//       </View>

//       {/* Modal */}
//       <BranchFilterModal
//         visible={visible}
//         onClose={() => setVisible(false)}
//         onApply={handleApply}
//         onReset={handleReset}
//         activeDropdown={activeDropdown}
//         setActiveDropdown={setActiveDropdown}
//         tempBranch={tempBranch}
//         setTempBranch={setTempBranch}
//         tempSession={tempSession}
//         setTempSession={setTempSession}
//         branches={branches?.branchlist || []}
//         sessions={sessions?.sessionlist || []}
//       />
//     </Screen>
//   );
// };

// export default BranchStrength;

// const styles = StyleSheet.create({
//   tableCard: {
//     backgroundColor: colors.white,
//     flex: 1,
//     marginTop: 10,
//   },
// });

import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Modal,
} from "react-native";
import { useSelector } from "react-redux";

import Screen from "../../Component/Screen";
import Loader from "../../Component/Loader";
import { ConstantStyles } from "../../Utils/ConstantStyles";
import { api } from "../../Utils/Api";
import QueryHandler from "../../Services/Queries/QueryHandler";
import colors from "../../Utils/Colors";
import BranchStrengthTable from "./BranchStrengthTable";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import Ionicons from "react-native-vector-icons/Ionicons";
import NoData from "../../Component/NoData";

const BranchStrength = () => {
  const chairmanData = useSelector((state) => state.auth.chairmanData);

  console.log("---->", JSON.stringify(chairmanData, null, 4));

  const [selectedBranch, setSelectedBranch] = useState([]);
  const [selectedSession, setSelectedSession] = useState(
    chairmanData.session_id,
  );

  const [activeDropdown, setActiveDropdown] = useState(null);

  const [tempBranch, setTempBranch] = useState([]);
  const [tempSession, setTempSession] = useState(chairmanData.session_id);

  const { data: branches } = QueryHandler({
    key: `${api.getBranchs}-${chairmanData.id}`,
    url: api.getBranchs,
  });

  const { data: sessions } = QueryHandler({
    key: `${api.getSessions}-${chairmanData.id}`,
    url: api.getSessions,
  });

  const { data, isLoading } = QueryHandler({
    key: `${api.getBranchStrength}-${chairmanData.id}-${selectedBranch}-${selectedSession}`,
    url: api.getBranchStrength,
    data: {
      brc_id: selectedBranch || "",
      session_id: selectedSession || chairmanData.session_id,
    },
  });

  const getSelectedLabel = (list, ids, key) => {
    if (Array.isArray(ids)) {
      return list
        ?.filter((i) => ids.includes(i.id))
        ?.map((i) => i[key])
        ?.join(", ");
    }

    return list?.find((i) => i.id === ids)?.[key];
  };

  const renderItem = (
    item,
    selectedValue,
    onSelect,
    labelKey,
    isMulti = false,
  ) => {
    const isSelected = isMulti
      ? selectedValue.includes(item.id)
      : selectedValue === item.id;
    return (
      <>
        <TouchableOpacity
          style={[
            styles.item,
            selectedValue === item.id && styles.selectedItem,
          ]}
          onPress={() => {
            if (isMulti) {
              onSelect((prev) =>
                prev.includes(item.id)
                  ? prev.filter((id) => id !== item.id)
                  : [...prev, item.id],
              );
            } else {
              onSelect(item.id);
              setActiveDropdown(null);
            }
          }}
        >
          <Text
            style={[styles.itemText, isSelected && styles.selectedItemText]}
          >
            {item[labelKey]}
          </Text>

          {isSelected && <Text style={styles.checkmark}>✓</Text>}
        </TouchableOpacity>
      </>
    );
  };

  const handleApply = () => {
    setSelectedBranch(tempBranch);
    setSelectedSession(tempSession);
  };

  const handleReset = () => {
    setTempBranch([]);
    setTempSession(chairmanData.session_id);
    setSelectedBranch([]);
    setSelectedSession(chairmanData.session_id);
  };

  return (
    <Screen title="Branch-Wise Strength" backArrow>
      <View style={ConstantStyles.mainView}>
        {/* FILTER BOX */}
        <View style={styles.filterBox}>
          {/* Branch */}
          <TouchableOpacity
            style={styles.button}
            onPress={() => setActiveDropdown("branch")}
          >
            <View style={styles.buttonContent}>
              <Text style={styles.buttonValue}>
                {getSelectedLabel(branches?.branchlist, tempBranch, "name") ||
                  "Select Branch"}
              </Text>
              <MaterialIcons name="arrow-drop-down" size={22} />
            </View>
          </TouchableOpacity>

          {/* Session */}
          <TouchableOpacity
            style={styles.button}
            onPress={() => setActiveDropdown("session")}
          >
            <View style={styles.buttonContent}>
              <Text style={styles.buttonValue}>
                {getSelectedLabel(
                  sessions?.sessionlist,
                  tempSession,
                  "session",
                ) || "Select Session"}
              </Text>
              <MaterialIcons name="arrow-drop-down" size={22} />
            </View>
          </TouchableOpacity>

          {/* Actions */}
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
          {/* {data?.list && (
            <BranchStrengthTable
              list={data?.list}
              grandTotal={data?.grand_total}
            />
          )} */}

          {!isLoading && data?.list?.length === 0 ? (
            <NoData />
          ) : (
            <>
              {data?.list && (
                <BranchStrengthTable
                  list={data?.list}
                  grandTotal={data?.grand_total}
                />
              )}
            </>
          )}
          <Loader visible={isLoading} />
        </View>

        {/* MODAL DROPDOWN */}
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
              <Text style={styles.modalTitle}>
                {activeDropdown === "branch"
                  ? "Select Branch"
                  : "Select Session"}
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

              <FlatList
                data={
                  activeDropdown === "branch"
                    ? branches?.branchlist || []
                    : sessions?.sessionlist || []
                }
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) =>
                  activeDropdown === "branch"
                    ? renderItem(item, tempBranch, setTempBranch, "name", true)
                    : renderItem(
                        item,
                        tempSession,
                        setTempSession,
                        "session",
                        false,
                      )
                }
              />
              {/* ✅ DONE BUTTON */}
              {activeDropdown === "branch" && (
                <TouchableOpacity
                  style={styles.doneButton}
                  onPress={() => setActiveDropdown(null)}
                >
                  <Text style={styles.doneButtonText}>Done</Text>
                </TouchableOpacity>
              )}
            </View>
          </TouchableOpacity>
        </Modal>
      </View>
    </Screen>
  );
};

export default BranchStrength;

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

  doneButton: {
    backgroundColor: colors.darkRed,
    marginTop: 10,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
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
