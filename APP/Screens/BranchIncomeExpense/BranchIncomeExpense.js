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
import moment from "moment";

import Screen from "../../Component/Screen";
import Loader from "../../Component/Loader";
import { ConstantStyles } from "../../Utils/ConstantStyles";
import { api } from "../../Utils/Api";
import QueryHandler from "../../Services/Queries/QueryHandler";
import colors from "../../Utils/Colors";
import BranchIncomeExpenseTable from "./BranchIncomeExpenseTable";
import Ionicons from "react-native-vector-icons/Ionicons";
import NoData from "../../Component/NoData";

const BranchIncomeExpense = () => {
  const chairmanData = useSelector((state) => state.auth.chairmanData);

  // ================= SINGLE MODAL =================
  const [activeDropdown, setActiveDropdown] = useState(null);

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

  // ================= API =================
  const { data: branchesData } = QueryHandler({
    key: `${api.getBranchs}-${chairmanData.id}`,
    url: api.getBranchs,
  });

  const { data: periodList } = QueryHandler({
    key: `${api.getPeriodType}-${chairmanData.id}`,
    url: api.getPeriodType,
  });

  const feeTypeList = periodList?.periodtypelist || {};

  const { data, isLoading } = QueryHandler({
    key: `${api.getBranchWiseIncomeExpenses}-${chairmanData.id}-${branch}-${feeType}-${startDate}-${endDate}`,
    url: api.getBranchWiseIncomeExpenses,
    data: {
      brc_id: branch.length ? branch : ["1"],
      period_type: feeType || "this_month",
      start_date: feeType === "period" ? startDate : "",
      end_date: feeType === "period" ? endDate : "",
    },
  });

  // ================= HELPERS =================
  const getBranchName = () => {
    if (!tempBranch?.length) return null;

    return branchesData?.branchlist
      ?.filter((i) => tempBranch.includes(i.id))
      ?.map((i) => i.name)
      ?.join(", ");
  };

  // ================= ACTIONS =================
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

  return (
    <Screen title="Branch Income Expense" backArrow>
      <View style={ConstantStyles.mainView}>
        {/* ================= FILTER BOX ================= */}
        <View style={styles.filterBox}>
          {/* BRANCH */}
          <TouchableOpacity
            style={styles.button}
            onPress={() => setActiveDropdown("branch")}
          >
            <View style={styles.buttonContent}>
              <Text style={styles.buttonValue}>
                {getBranchName() || "Select Branch"}
              </Text>
              <MaterialIcons name="arrow-drop-down" size={22} />
            </View>
          </TouchableOpacity>

          {/* FEE TYPE */}
          <TouchableOpacity
            style={styles.button}
            onPress={() => setActiveDropdown("fee")}
          >
            <View style={styles.buttonContent}>
              <Text style={styles.buttonValue}>
                <Text style={styles.buttonValue}>
                  {tempFeeType && feeTypeList[tempFeeType]
                    ? feeTypeList[tempFeeType]
                    : "Select Period Type"}
                </Text>
              </Text>
              <MaterialIcons name="arrow-drop-down" size={22} />
            </View>
          </TouchableOpacity>

          {/* DATE RANGE */}
          {tempFeeType === "period" && (
            <>
              <TouchableOpacity
                style={styles.button}
                onPress={() => setActiveDropdown("start")}
              >
                <View style={styles.buttonContent}>
                  <Text style={styles.buttonValue}>
                    {tempStartDate && moment(tempStartDate).isValid()
                      ? moment(tempStartDate).format("DD-MM-YYYY")
                      : "Select Start Date"}
                  </Text>
                  <MaterialIcons name="date-range" size={22} />
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.button}
                onPress={() => setActiveDropdown("end")}
              >
                <View style={styles.buttonContent}>
                  <Text style={styles.buttonValue}>
                    {tempEndDate && moment(tempEndDate).isValid()
                      ? moment(tempEndDate).format("DD-MM-YYYY")
                      : "Select End Date"}
                  </Text>
                  <MaterialIcons name="date-range" size={22} />
                </View>
              </TouchableOpacity>
            </>
          )}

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

        {/* ================= TABLE ================= */}
        <View style={styles.tableCard}>
          <ScrollView>
            {!isLoading && data?.list?.length === 0 ? (
              <NoData />
            ) : (
              <>
                {data?.list && (
                  <BranchIncomeExpenseTable
                    list={data.list}
                    grandSummary={data.grand_summary}
                  />
                )}
              </>
            )}
            {/* {data?.list && (
              <BranchIncomeExpenseTable
                list={data.list}
                grandSummary={data.grand_summary}
              />
            )} */}
          </ScrollView>
          <Loader visible={isLoading} />
        </View>

        {/* ================= SINGLE MODAL ================= */}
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
              {/* TITLE */}
              <Text style={styles.modalTitle}>
                {activeDropdown === "branch"
                  ? "Select Branch"
                  : activeDropdown === "fee"
                  ? "Select Period Type"
                  : activeDropdown === "start"
                  ? "Select Start Date"
                  : "Select End Date"}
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

              {/* BRANCH MULTI SELECT */}
              {activeDropdown === "branch" && (
                <>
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
                          setTempBranch((prev) =>
                            prev.includes(item.id)
                              ? prev.filter((id) => id !== item.id)
                              : [...prev, item.id],
                          );
                        }}
                      >
                        <Text
                          style={[
                            styles.itemText,
                            tempBranch.includes(item.id) &&
                              styles.selectedItemText,
                          ]}
                        >
                          {item.name}
                        </Text>

                        {tempBranch.includes(item.id) && (
                          <Text style={styles.checkmark}>✓</Text>
                        )}
                      </TouchableOpacity>
                    )}
                  />

                  {/* ✅ DONE BUTTON */}
                  <TouchableOpacity
                    style={styles.doneButton}
                    onPress={() => setActiveDropdown(null)}
                  >
                    <Text style={styles.doneButtonText}>Done</Text>
                  </TouchableOpacity>
                </>
              )}

              {/* FEE TYPE */}
              {activeDropdown === "fee" && (
                <FlatList
                  // data={Object.entries(feeTypeList).filter(
                  //   ([key]) => key !== "",
                  // )}

                  data={Object.entries(feeTypeList).filter(([key]) =>
                    ["this_month", "last_month", "period"].includes(key),
                  )}
                  keyExtractor={([key]) => key}
                  renderItem={({ item }) => {
                    const [key, value] = item;

                    return (
                      <TouchableOpacity
                        style={[
                          styles.item,
                          tempFeeType === key && styles.selectedItem,
                        ]}
                        onPress={() => {
                          setTempFeeType(key);

                          if (key !== "period") {
                            setTempStartDate("");
                            setTempEndDate("");
                          }

                          setActiveDropdown(null);
                        }}
                      >
                        <Text
                          style={[
                            styles.itemText,
                            tempFeeType === key && styles.selectedItemText,
                          ]}
                        >
                          {value}
                        </Text>
                        {tempFeeType === key && (
                          <Text style={styles.checkmark}>✓</Text>
                        )}
                      </TouchableOpacity>
                    );
                  }}
                />
              )}

              {/* START DATE */}
              {activeDropdown === "start" && (
                <Calendar
                  onDayPress={(day) => {
                    setTempStartDate(day.dateString);
                    setActiveDropdown(null);
                  }}
                  markedDates={{
                    [tempStartDate]: {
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

              {/* END DATE */}
              {activeDropdown === "end" && (
                <Calendar
                  onDayPress={(day) => {
                    setTempEndDate(day.dateString);
                    setActiveDropdown(null);
                  }}
                  markedDates={{
                    [tempEndDate]: {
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

export default BranchIncomeExpense;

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
