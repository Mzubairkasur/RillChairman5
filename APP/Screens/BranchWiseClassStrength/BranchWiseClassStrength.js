import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  ScrollView,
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
import Ionicons from "react-native-vector-icons/Ionicons";
import BranchWiseClassTable from "./AttendanceTable";
import NoData from "../../Component/NoData";

const BranchWiseClassStrength = () => {
  const chairmanData = useSelector((state) => state.auth.chairmanData);

  const [activeDropdown, setActiveDropdown] = useState(null);

  const [tempBranch, setTempBranch] = useState([]);
  const [tempSession, setTempSession] = useState(chairmanData.session_id);
  const [tempDate, setTempDate] = useState("");
  const [tempClass, setTempClass] = useState([]);

  const [branch, setBranch] = useState([]);
  const [sessionId, setSessionId] = useState(chairmanData.session_id);
  const [classIds, setClassIds] = useState([]);

  const { data: branchesData } = QueryHandler({
    key: `${api.getBranchs}-${chairmanData.id}`,
    url: api.getBranchs,
  });

  const { data: sessionsData } = QueryHandler({
    key: `${api.getSessions}-${chairmanData.id}`,
    url: api.getSessions,
  });

  const { data: classesData } = QueryHandler({
    key: `${api.getclass}-${chairmanData.id}`,
    url: api.getclass,
  });

  const { data, isLoading } = QueryHandler({
    key: `${api.getBranchWiseClassStrength}-${chairmanData.id}-${branch}-${sessionId}-${classIds}`,
    url: api.getBranchWiseClassStrength,
    data: {
      brc_id: branch || "",
      session_id: sessionId || chairmanData.session_id,
      class_id: classIds || [],
    },
  });

  const getBranchName = () => {
    if (!tempBranch?.length) return null;

    return branchesData?.branchlist
      ?.filter((i) => tempBranch.includes(i.id))
      ?.map((i) => i.name)
      ?.join(", ");
  };

  const handleMultiSelect = (id) => {
    setTempClass((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  const getMultiLabel = (list, ids, key) => {
    if (!ids?.length) return null;
    return list
      ?.filter((i) => ids.includes(i.id))
      .map((i) => i[key])
      .join(", ");
  };

  const getLabel = (list, id, key) => list?.find((i) => i.id === id)?.[key];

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

  const handleApply = () => {
    setBranch(tempBranch);
    setSessionId(tempSession);
    setClassIds(tempClass);
  };

  const handleReset = () => {
    setTempBranch([]);
    setTempSession(chairmanData.session_id);
    setTempDate("");
    setTempClass([]);

    setBranch([]);
    setSessionId(chairmanData.session_id);
    setClassIds([]);
  };

  return (
    <Screen title="Branch-Wise Class Strength" backArrow>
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
                {getBranchName() || "Select Branch"}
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
                {getLabel(sessionsData?.sessionlist, tempSession, "session") ||
                  "Select Session"}
              </Text>
              <MaterialIcons name="arrow-drop-down" size={22} />
            </View>
          </TouchableOpacity>

          {/* Class */}
          <TouchableOpacity
            style={styles.button}
            onPress={() => setActiveDropdown("class")}
          >
            <View style={styles.buttonContent}>
              <Text style={styles.buttonValue}>
                {getMultiLabel(classesData?.classlist, tempClass, "class") ||
                  "Select Class"}
              </Text>
              <MaterialIcons name="arrow-drop-down" size={22} />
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
            {!isLoading && data?.data?.classes?.length === 0 ? (
              <NoData />
            ) : (
              <>
                {data && Object.keys(data?.data).length > 0 && (
                  <BranchWiseClassTable
                    // list={data?.list}
                    data={data?.data}
                    title={"Branch-Wise Class Strength"}
                  />
                )}
              </>
            )}
            {/* {data && Object.keys(data?.data).length > 0 && (
              <BranchWiseClassTable
                // list={data?.list}
                data={data?.data}
                title={"Branch-Wise Class Strength"}
              />
            )} */}
          </ScrollView>

          <Loader visible={isLoading} />
        </View>

        {/* ================= MODAL ================= */}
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
                  : activeDropdown === "class"
                  ? "Select Class"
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

              {/* CLASS */}
              {activeDropdown === "class" && (
                <FlatList
                  data={classesData?.classlist || []}
                  keyExtractor={(i) => i.id.toString()}
                  renderItem={({ item }) => {
                    const selected = tempClass.includes(item.id);

                    return (
                      <TouchableOpacity
                        style={[styles.item, selected && styles.selectedItem]}
                        onPress={() => handleMultiSelect(item.id)}
                      >
                        <Text
                          style={[
                            styles.itemText,
                            selected && styles.selectedItemText,
                          ]}
                        >
                          {item.class}
                        </Text>

                        {selected && <Text style={styles.checkmark}>✓</Text>}
                      </TouchableOpacity>
                    );
                  }}
                />
              )}

              {/* ✅ DONE BUTTON */}
              {activeDropdown == "class" && (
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

export default BranchWiseClassStrength;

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
