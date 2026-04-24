import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Modal,
  ScrollView,
} from "react-native";
import { useSelector } from "react-redux";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

import Screen from "../../Component/Screen";
import Loader from "../../Component/Loader";
import { ConstantStyles } from "../../Utils/ConstantStyles";
import { api } from "../../Utils/Api";
import QueryHandler from "../../Services/Queries/QueryHandler";
import colors from "../../Utils/Colors";
import { Calendar } from "react-native-calendars";
import moment from "moment";
import BranchWiseSummaryTable from "./BranchWiseSummaryTable";
import Ionicons from "react-native-vector-icons/Ionicons";
import NoData from "../../Component/NoData";

const BranchWiseSummary = () => {
  const chairmanData = useSelector((state) => state.auth.chairmanData);

  // ================= SINGLE MODAL =================
  const [activeDropdown, setActiveDropdown] = useState(null);

  // ================= TEMP STATE =================
  const [tempBranch, setTempBranch] = useState([""]);
  const [tempSession, setTempSession] = useState(chairmanData.session_id);
  const [tempFeeType, setTempFeeType] = useState([""]);
  const [tempStatus, setTempStatus] = useState("yes");
  const [tempPeriodType, setTempPeriodType] = useState("");
  const [tempStartDate, setTempStartDate] = useState("");
  const [tempEndDate, setTempEndDate] = useState("");

  // ================= FINAL STATE =================
  const [branch, setBranch] = useState([""]);
  const [sessionId, setSessionId] = useState(chairmanData.session_id);
  const [feeType, setFeeType] = useState([]);
  const [periodType, setPeriodType] = useState("");

  const [status, setStatus] = useState("yes");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // ================= DROPDOWN APIs =================
  const { data: branchesData } = QueryHandler({
    key: `${api.getBranchs}-${chairmanData.id}`,
    url: api.getBranchs,
  });

  const { data: sessionsData } = QueryHandler({
    key: `${api.getSessions}-${chairmanData.id}`,
    url: api.getSessions,
  });

  const { data: feeTypeData } = QueryHandler({
    key: `${api.getFeesType}-${chairmanData.id}`,
    url: api.getFeesType,
  });

  const { data: periodList } = QueryHandler({
    key: `${api.getPeriodType}-${chairmanData.id}`,
    url: api.getPeriodType,
  });

  const statusList = [
    { id: "yes", label: "Yes" },
    { id: "no", label: "No" },
    { id: "all", label: "All" },
  ];

  // ================= MAIN API =================
  const { data, isLoading } = QueryHandler({
    key: `${api.getBranchWiseSummary}-${chairmanData.id}-${branch}-${sessionId}-${feeType}-${status}-${periodType}-${startDate}-${endDate}`,
    url: api.getBranchWiseSummary,
    data: {
      brc_id: branch,
      session_id: sessionId || chairmanData.session_id,
      feetype_id: feeType.map((id) => ({ id })) || [],
      status_id: status,
      period_type: periodType || "this_year",
      start_date: periodType === "period" ? startDate : "",
      end_date: periodType === "period" ? endDate : "",
    },
  });

  const formattedList =
    data?.monthslist?.map((month) => {
      const item = data?.list?.[month] || {};
      return {
        month,
        ...item,
      };
    }) || [];

  // ================= HELPERS =================
  const getMultiLabel = (list, selected, key) => {
    if (!selected?.length) return null;
    return list
      ?.filter((i) => selected.includes(i.id))
      ?.map((i) => i[key])
      ?.join(", ");
  };

  const getSingleLabel = (list, id, key) =>
    list?.find((i) => i.id === id)?.[key];

  // ================= ACTIONS =================
  const handleApply = () => {
    setBranch(tempBranch);
    setSessionId(tempSession);
    setFeeType(tempFeeType);
    setPeriodType(tempPeriodType);
    setStatus(tempStatus);
  };

  const handleReset = () => {
    setTempBranch([""]);
    setTempSession(chairmanData.session_id);
    setTempFeeType([]);
    setTempStatus("yes");
    setTempPeriodType("");
    setTempStartDate("");
    setTempEndDate("");

    setBranch([""]);
    setSessionId(chairmanData.session_id);
    setFeeType([]);
    setStatus("yes");
    setPeriodType("");
    setStartDate("");
    setEndDate("");
  };

  return (
    <Screen title="Branch-Wise Annual Summary" backArrow>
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
                {getMultiLabel(branchesData?.branchlist, tempBranch, "name") ||
                  "Select Branch"}
              </Text>
              <MaterialIcons name="arrow-drop-down" size={22} />
            </View>
          </TouchableOpacity>

          {/* SESSION */}
          <TouchableOpacity
            style={styles.button}
            onPress={() => setActiveDropdown("session")}
          >
            <View style={styles.buttonContent}>
              <Text style={styles.buttonValue}>
                {getSingleLabel(
                  sessionsData?.sessionlist,
                  tempSession,
                  "session",
                ) || "Select Session"}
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
                {getMultiLabel(
                  feeTypeData?.feestypelist,
                  tempFeeType,
                  "type",
                ) || "Select Fee Type"}
              </Text>
              <MaterialIcons name="arrow-drop-down" size={22} />
            </View>
          </TouchableOpacity>

          {/* STATUS */}
          <TouchableOpacity
            style={styles.button}
            onPress={() => setActiveDropdown("status")}
          >
            <View style={styles.buttonContent}>
              <Text style={styles.buttonValue}>
                {statusList.find((i) => i.id === tempStatus)?.label ||
                  "Select Status"}
              </Text>
              <MaterialIcons name="arrow-drop-down" size={22} />
            </View>
          </TouchableOpacity>

          {/* PERIOD TYPE */}
          <TouchableOpacity
            style={styles.button}
            onPress={() => setActiveDropdown("period")}
          >
            <View style={styles.buttonContent}>
              <Text style={styles.buttonValue}>
                <Text style={styles.buttonValue}>
                  {tempPeriodType &&
                  periodList?.periodtypelist?.[tempPeriodType]
                    ? periodList.periodtypelist[tempPeriodType]
                    : "Select Period Type"}
                </Text>
              </Text>
              <MaterialIcons name="arrow-drop-down" size={22} />
            </View>
          </TouchableOpacity>

          {/* DATE RANGE */}
          {tempPeriodType === "period" && (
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
            {/* Your table component here */}

            {!isLoading && data?.list?.length === 0 ? (
              <NoData />
            ) : (
              <>
                {data?.list && (
                  <BranchWiseSummaryTable
                    // list={formattedList}
                    // grandSummary={data?.grand_summary || {}}
                    monthslist={data.monthslist}
                    list={data.list}
                  />
                )}
              </>
            )}
            {/* {data?.list && (
              <BranchWiseSummaryTable
                // list={formattedList}
                // grandSummary={data?.grand_summary || {}}
                monthslist={data.monthslist}
                list={data.list}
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
              <Text style={styles.modalTitle}>
                {activeDropdown === "branch"
                  ? "Select Branch"
                  : activeDropdown === "session"
                  ? "Select Session"
                  : activeDropdown === "fee"
                  ? "Select Fee Type"
                  : activeDropdown === "status"
                  ? "Select Status"
                  : activeDropdown === "period"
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

              {/* BRANCH MULTI */}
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
                        onPress={() =>
                          setTempBranch((prev) =>
                            prev.includes(item.id)
                              ? prev.filter((id) => id !== item.id)
                              : [...prev, item.id],
                          )
                        }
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

              {/* SESSION */}
              {activeDropdown === "session" && (
                <FlatList
                  data={sessionsData?.sessionlist || []}
                  keyExtractor={(i) => i.id.toString()}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={[
                        styles.item,
                        tempSession === item.id && styles.selectedItem,
                      ]}
                      onPress={() => {
                        setTempSession(item.id);
                        setActiveDropdown(null);
                      }}
                    >
                      <Text
                        style={[
                          styles.itemText,
                          tempSession === item.id && styles.selectedItemText,
                        ]}
                      >
                        {item.session}
                      </Text>
                      {tempSession === item.id && (
                        <Text style={styles.checkmark}>✓</Text>
                      )}
                    </TouchableOpacity>
                  )}
                />
              )}

              {/* FEE TYPE MULTI */}
              {activeDropdown === "fee" && (
                <>
                  <FlatList
                    data={feeTypeData?.feestypelist || []}
                    keyExtractor={(i) => i.id.toString()}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={[
                          styles.item,
                          tempFeeType.includes(item.id) && styles.selectedItem,
                        ]}
                        onPress={() =>
                          setTempFeeType((prev) =>
                            prev.includes(item.id)
                              ? prev.filter((id) => id !== item.id)
                              : [...prev, item.id],
                          )
                        }
                      >
                        <Text
                          style={[
                            styles.itemText,
                            tempFeeType.includes(item.id) &&
                              styles.selectedItemText,
                          ]}
                        >
                          {item.type}
                        </Text>
                        {tempFeeType.includes(item.id) && (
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

              {/* STATUS */}
              {activeDropdown === "status" && (
                <FlatList
                  data={statusList}
                  keyExtractor={(i) => i.id}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={[
                        styles.item,
                        tempStatus === item.id && styles.selectedItem,
                      ]}
                      onPress={() => {
                        setTempStatus(item.id);
                        setActiveDropdown(null);
                      }}
                    >
                      <Text
                        style={[
                          styles.itemText,
                          tempStatus === item.id && styles.selectedItemText,
                        ]}
                      >
                        {item.label}
                      </Text>
                      {tempStatus === item.id && (
                        <Text style={styles.checkmark}>✓</Text>
                      )}
                    </TouchableOpacity>
                  )}
                />
              )}

              {/* PERIOD TYPE */}
              {activeDropdown === "period" && (
                <FlatList
                  data={Object.entries(periodList?.periodtypelist)
                    ?.slice(-3)
                    .filter(([key]) => key !== "")}
                  keyExtractor={([key]) => key}
                  renderItem={({ item }) => {
                    const [key, value] = item;

                    return (
                      <TouchableOpacity
                        style={[
                          styles.item,
                          tempPeriodType === key && styles.selectedItem,
                        ]}
                        onPress={() => {
                          setTempPeriodType(key);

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
                            tempPeriodType === key && styles.selectedItemText,
                          ]}
                        >
                          {value}
                        </Text>
                        {tempPeriodType === key && (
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

export default BranchWiseSummary;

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
  closeButton: {
    position: "absolute",
    right: 12,
    top: 12,
  },
});
