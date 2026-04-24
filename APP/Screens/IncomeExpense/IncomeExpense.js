// import React, { useEffect, useState, useCallback } from "react";
// import { StyleSheet, Text, View, FlatList, ScrollView } from "react-native";
// import { useSelector } from "react-redux";

// import Screen from "../../Component/Screen";
// import Loader from "../../Component/Loader";
// import { ConstantStyles } from "../../Utils/ConstantStyles";
// import { api } from "../../Utils/Api";
// import QueryHandler from "../../Services/Queries/QueryHandler";
// import colors from "../../Utils/Colors";
// import IncomeExpenseTable from "./IncomeExpenseTable";
// import IncomeExpenseFilterModal from "./IncomeExpenseFilterModal";
// import SearchFilterBar from "../../Component/SearchFilterBar";

// const IncomeExpense = () => {
//   const chairmanData = useSelector((state) => state.auth.chairmanData);

//   const [visible, setVisible] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);

//   const [tempBranch, setTempBranch] = useState(null);
//   const [tempStartDate, setTempStartDate] = useState("");
//   const [tempEndDate, setTempEndDate] = useState("");

//   const [branch, setBranch] = useState("");
//   const [startDate, setStartDate] = useState("2026-01-01");
//   const [endDate, setEndDate] = useState("2026-03-31");

//   const { data: branchesData } = QueryHandler({
//     key: `${api.getBranchs}-${chairmanData.id}`,
//     url: api.getBranchs,
//   });

//   const { data, isLoading } = QueryHandler({
//     key: `${api.getDailyIncomeExpenses}-${chairmanData.id}-${branch}-${startDate}-${endDate}`,
//     url: api.getDailyIncomeExpenses,
//     data: {
//       brc_id: branch || [3, 4],
//       period_type: "this_month",
//       start_date: startDate ?? "",
//       end_date: endDate ?? "",
//     },
//   });

//   const handleApply = () => {
//     setBranch(tempBranch);
//     setStartDate(tempStartDate);
//     setEndDate(tempEndDate);
//     setVisible(false);
//   };

//   const handleReset = () => {
//     setTempBranch(null);
//     setTempStartDate("");
//     setTempEndDate("");
//   };

//   return (
//     <Screen title="Income & Expense" backArrow>
//       <View style={ConstantStyles.mainView}>
//         <SearchFilterBar
//           searchText={"Search by Branch Id, Start Date and End Date"}
//           onPress={() => setVisible(true)}
//           onFilterPress={() => setVisible(true)}
//         />
//         <View style={styles.tableCard}>
//           <ScrollView showsVerticalScrollIndicator={false}>
//             {data && data?.list && Object.keys(data?.list).length > 0 && (
//               <IncomeExpenseTable
//                 list={data?.list}
//                 grandSummary={data?.grand_summary}
//               />
//             )}
//           </ScrollView>
//           <Loader visible={isLoading} />
//         </View>
//       </View>

//       <IncomeExpenseFilterModal
//         visible={visible}
//         onClose={() => setVisible(false)}
//         onApply={handleApply}
//         onReset={handleReset}
//         activeDropdown={activeDropdown}
//         setActiveDropdown={setActiveDropdown}
//         tempBranch={tempBranch}
//         setTempBranch={setTempBranch}
//         tempStartDate={tempStartDate}
//         setTempStartDate={setTempStartDate}
//         tempEndDate={tempEndDate}
//         setTempEndDate={setTempEndDate}
//         branches={branchesData?.branchlist || []}
//       />
//     </Screen>
//   );
// };

// export default IncomeExpense;

// const styles = StyleSheet.create({
//   tableCard: {
//     backgroundColor: colors.white,
//     flex: 1,
//   },
//   flex: {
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
import { Calendar } from "react-native-calendars";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

import Screen from "../../Component/Screen";
import Loader from "../../Component/Loader";
import { ConstantStyles } from "../../Utils/ConstantStyles";
import { api } from "../../Utils/Api";
import QueryHandler from "../../Services/Queries/QueryHandler";
import colors from "../../Utils/Colors";
import IncomeExpenseTable from "./IncomeExpenseTable";
import SearchFilterBar from "../../Component/SearchFilterBar";
import moment from "moment";

const IncomeExpense = () => {
  const chairmanData = useSelector((state) => state.auth.chairmanData);

  // ================= MODALS =================
  const [branchModal, setBranchModal] = useState(false);
  const [feeModal, setFeeModal] = useState(false);
  const [calendarType, setCalendarType] = useState(null);

  // ================= TEMP STATE =================
  const [tempBranch, setTempBranch] = useState([]);
  const [tempFeeType, setTempFeeType] = useState("");
  const [tempStartDate, setTempStartDate] = useState("");
  const [tempEndDate, setTempEndDate] = useState("");

  // ================= FINAL STATE =================
  const [branch, setBranch] = useState([]);
  const [feeType, setFeeType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // ================= BRANCH API =================
  const { data: branchesData } = QueryHandler({
    key: `${api.getBranchs}-${chairmanData.id}`,
    url: api.getBranchs,
  });

  // ================= FEE TYPE API =================
  const { data: periodList } = QueryHandler({
    key: `${api.getPeriodType}-${chairmanData.id}`,
    url: api.getPeriodType,
  });

  const feeTypeList = periodList?.periodtypelist || {};

  // ================= MAIN API =================
  const { data, isLoading } = QueryHandler({
    key: `${api.getDailyIncomeExpenses}-${chairmanData.id}-${branch}-${feeType}-${startDate}-${endDate}`,
    url: api.getDailyIncomeExpenses,
    data: {
      brc_id: branch.length ? branch : [3],
      period_type: feeType || "this_month",
      start_date: feeType === "period" ? startDate : "",
      end_date: feeType === "period" ? endDate : "",
    },
  });

  // ================= APPLY =================
  const handleApply = () => {
    setBranch(tempBranch);
    setFeeType(tempFeeType);

    if (tempFeeType === "period") {
      setStartDate(tempStartDate);
      setEndDate(tempEndDate);
    } else {
      setStartDate("");
      setEndDate("");
    }
  };

  // ================= RESET =================
  const handleReset = () => {
    setTempBranch([]);
    setTempFeeType("");
    setTempStartDate("");
    setTempEndDate("");

    setBranch([]);
    setFeeType("");
    setStartDate("");
    setEndDate("");
  };

  // ================= BRANCH NAME =================
  const getBranchName = () => {
    if (!tempBranch?.length) return null;

    return branchesData?.branchlist
      ?.filter((i) => tempBranch.includes(i.id))
      ?.map((i) => i.name)
      ?.join(", ");
  };

  return (
    <Screen title="Income & Expense" backArrow>
      <View style={ConstantStyles.mainView}>
        {/* ================= FILTER CARD ================= */}
        <View style={styles.card}>
          {/* BRANCH */}
          <TouchableOpacity
            style={styles.button}
            onPress={() => setBranchModal(true)}
          >
            <View style={styles.row}>
              <Text style={styles.text}>
                {getBranchName() || "Select Branch"}
              </Text>
              <MaterialIcons name="arrow-drop-down" size={22} />
            </View>
          </TouchableOpacity>

          {/* FEE TYPE */}
          <TouchableOpacity
            style={styles.button}
            onPress={() => setFeeModal(true)}
          >
            <View style={styles.row}>
              <Text style={styles.text}>
                {feeTypeList[tempFeeType] || "Select Fee Type"}
              </Text>
              <MaterialIcons name="arrow-drop-down" size={22} />
            </View>
          </TouchableOpacity>

          {/* DATE RANGE ONLY FOR PERIOD */}
          {tempFeeType === "period" && (
            <>
              <TouchableOpacity
                style={styles.button}
                onPress={() => setCalendarType("start")}
              >
                <View style={styles.row}>
                  <Text style={styles.text}>
                    {tempStartDate && moment(tempStartDate).isValid()
                      ? moment(tempStartDate).format("DD-MM-YYYY")
                      : "Select Start Date"}
                  </Text>
                  <MaterialIcons name="date-range" size={22} />
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.button}
                onPress={() => setCalendarType("end")}
              >
                <View style={styles.row}>
                  <Text style={styles.text}>
                    <Text style={styles.text}>
                      {tempEndDate && moment(tempEndDate).isValid()
                        ? moment(tempEndDate).format("DD-MM-YYYY")
                        : "Select End Date"}
                    </Text>
                  </Text>
                  <MaterialIcons name="date-range" size={22} />
                </View>
              </TouchableOpacity>
            </>
          )}

          {/* ACTIONS */}
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
              <Text style={styles.resetText}>Reset</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.applyBtn} onPress={handleApply}>
              <Text style={styles.applyText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ================= TABLE ================= */}
        <ScrollView>
          {data?.list && (
            <IncomeExpenseTable
              list={data.list}
              grandSummary={data.grand_summary}
            />
          )}
        </ScrollView>

        <Loader visible={isLoading} />
      </View>

      {/* ================= BRANCH MODAL (MULTI SELECT) ================= */}
      <Modal visible={branchModal} transparent animationType="fade">
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setBranchModal(false)}
        >
          <View style={styles.modal}>
            <FlatList
              data={branchesData?.branchlist || []}
              keyExtractor={(i) => i.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.item,
                    tempBranch.includes(item.id) && styles.selectedItem,
                  ]}
                  onPress={() => {
                    setTempBranch((prev) => {
                      if (prev.includes(item.id)) {
                        return prev.filter((id) => id !== item.id);
                      } else {
                        return [...prev, item.id];
                      }
                    });
                  }}
                >
                  <Text style={styles.itemText}>{item.name}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      {/* ================= FEE TYPE MODAL ================= */}
      <Modal visible={feeModal} transparent animationType="fade">
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setFeeModal(false)}
        >
          <View style={styles.modal}>
            <FlatList
              data={Object.entries(feeTypeList)}
              keyExtractor={([key]) => key}
              renderItem={({ item }) => {
                const [key, value] = item;

                return (
                  <TouchableOpacity
                    style={styles.item}
                    onPress={() => {
                      setTempFeeType(key);

                      if (key !== "period") {
                        setTempStartDate("");
                        setTempEndDate("");
                      }

                      setFeeModal(false);
                    }}
                  >
                    <Text style={styles.itemText}>{value}</Text>
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      {/* ================= CALENDAR ================= */}
      <Modal visible={!!calendarType} transparent animationType="fade">
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setCalendarType(null)}
        >
          <View style={styles.calendarBox}>
            <Calendar
              onDayPress={(day) => {
                if (calendarType === "start") {
                  setTempStartDate(day.dateString);
                } else {
                  setTempEndDate(day.dateString);
                }
                setCalendarType(null);
              }}
              markedDates={{
                [calendarType === "start" ? tempStartDate : tempEndDate]: {
                  selected: true,
                  selectedColor: colors.darkRed,
                },
              }}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </Screen>
  );
};

export default IncomeExpense;

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    padding: 14,
    marginBottom: 8,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  text: {
    fontSize: 14,
    color: colors.black,
  },

  actionRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10,
  },

  resetBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: colors.darkRed,
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  applyBtn: {
    flex: 1,
    backgroundColor: colors.darkRed,
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  resetText: {
    color: colors.darkRed,
    fontWeight: "600",
  },

  applyText: {
    color: "#fff",
    fontWeight: "600",
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 20,
  },

  modal: {
    backgroundColor: "#fff",
    borderRadius: 12,
    maxHeight: "70%",
    padding: 10,
  },

  calendarBox: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 10,
  },

  item: {
    padding: 14,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },

  selectedItem: {
    backgroundColor: "#e8f0fe",
  },

  itemText: {
    fontSize: 15,
  },
});
