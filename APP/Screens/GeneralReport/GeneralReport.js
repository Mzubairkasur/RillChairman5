// import React, { useEffect, useState, useCallback } from "react";
// import { StyleSheet, Text, View, FlatList, ScrollView } from "react-native";
// import { useSelector } from "react-redux";

// import Screen from "../../Component/Screen";
// import Loader from "../../Component/Loader";
// import { ConstantStyles } from "../../Utils/ConstantStyles";
// import { api } from "../../Utils/Api";
// import QueryHandler from "../../Services/Queries/QueryHandler";
// import colors from "../../Utils/Colors";
// import AchievementTable from "./AchievementTable";
// import ComplaintTable from "./ComplaintTable";
// import AttendanceTable from "./AttendanceTable";
// import ExamResultTable from "./ExamResultTable";
// import SubjectReportTable from "./SubjectReportTable";
// import StudentDetailTable from "./StudentDetailTable";
// import GeneralReportFilterModal from "./GeneralReportFilterModal";
// import SearchFilterBar from "../../Component/SearchFilterBar";

// const GeneralReport = () => {
//   const chairmanData = useSelector((state) => state.auth.chairmanData);

//   const [visible, setVisible] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);

//   const [tempAdmitNo, setTempAdmitNo] = useState("");
//   const [tempSession, setTempSession] = useState(null);

//   const [admitNo, setAdmitNo] = useState("");
//   const [sessionId, setSessionId] = useState(null);

//   const { data: sessionsData } = QueryHandler({
//     key: `${api.getSessions}-${chairmanData.id}`,
//     url: api.getSessions,
//   });

//   const { data, isLoading } = QueryHandler({
//     key: `${api.getStudentGeneralReport}-${chairmanData.id}-${admitNo}-${sessionId}`,
//     url: api.getStudentGeneralReport,
//     data: {
//       admit_no: admitNo,
//       session_id: sessionId,
//     },
//   });

//   const handleApply = () => {
//     setAdmitNo(tempAdmitNo);
//     setSessionId(tempSession);
//     setVisible(false);
//   };

//   const handleReset = () => {
//     setTempAdmitNo("");
//     setTempSession(null);
//   };

//   return (
//     <Screen title="General Report" backArrow>
//       <View style={ConstantStyles.mainView}>
//         <SearchFilterBar
//           // searchText={
//           //   tempAdmitNo
//           //     ? `Admit No: ${tempAdmitNo}`
//           //     : tempSession
//           //     ? `Session: ${
//           //         sessionsData?.sessionlist?.find((s) => s.id === tempSession)
//           //           ?.session
//           //       }`
//           //     : ""
//           // }

//           searchText={"Search by Admission Number and Session Id"}
//           onPress={() => setVisible(true)}
//           onFilterPress={() => setVisible(true)}
//         />

//         <View style={styles.tableCard}>
//           <ScrollView showsVerticalScrollIndicator={false}>
//             {data &&
//               data?.student_detail &&
//               Object.keys(data?.student_detail).length > 0 && (
//                 <StudentDetailTable student={data?.student_detail} />
//               )}
//             {data &&
//               data?.month_totals &&
//               Object.keys(data?.month_totals).length > 0 && (
//                 <AttendanceTable monthTotals={data?.month_totals} />
//               )}

//             {data && data?.exam_result && data?.exam_result?.length > 0 && (
//               <ExamResultTable examResults={data?.exam_result} />
//             )}

//             {data &&
//               data?.subject_report &&
//               data?.subject_report.length > 0 && (
//                 <SubjectReportTable subjectReport={data?.subject_report} />
//               )}

//             {data && data?.achievement && data?.achievement.length > 0 && (
//               <AchievementTable achievements={data?.achievement} />
//             )}

//             {data && data?.complaint && data?.complaint?.length > 0 && (
//               <ComplaintTable complaints={data?.complaint} />
//             )}
//           </ScrollView>
//           <Loader visible={isLoading} />
//         </View>
//       </View>

//       <GeneralReportFilterModal
//         visible={visible}
//         onClose={() => setVisible(false)}
//         onApply={handleApply}
//         onReset={handleReset}
//         activeDropdown={activeDropdown}
//         setActiveDropdown={setActiveDropdown}
//         tempAdmitNo={tempAdmitNo}
//         setTempAdmitNo={setTempAdmitNo}
//         tempSession={tempSession}
//         setTempSession={setTempSession}
//         sessions={sessionsData?.sessionlist || []}
//       />
//     </Screen>
//   );
// };

// export default GeneralReport;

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
  Modal,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { useSelector } from "react-redux";

import Screen from "../../Component/Screen";
import Loader from "../../Component/Loader";
import { ConstantStyles } from "../../Utils/ConstantStyles";
import { api } from "../../Utils/Api";
import QueryHandler from "../../Services/Queries/QueryHandler";
import colors from "../../Utils/Colors";

import AchievementTable from "./AchievementTable";
import ComplaintTable from "./ComplaintTable";
import AttendanceTable from "./AttendanceTable";
import ExamResultTable from "./ExamResultTable";
import SubjectReportTable from "./SubjectReportTable";
import StudentDetailTable from "./StudentDetailTable";
import SearchFilterBar from "../../Component/SearchFilterBar";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import FeeSummaryTable from "./FeeSummaryTable";
import Ionicons from "react-native-vector-icons/Ionicons";
import NoData from "../../Component/NoData";

const GeneralReport = () => {
  const chairmanData = useSelector((state) => state.auth.chairmanData);

  const [activeDropdown, setActiveDropdown] = useState(null);

  // TEMP (UI)
  const [tempAdmitNo, setTempAdmitNo] = useState("");
  const [tempSession, setTempSession] = useState(chairmanData.session_id);

  // FINAL (API)
  const [admitNo, setAdmitNo] = useState("");
  const [sessionId, setSessionId] = useState(chairmanData.session_id);

  const { data: sessionsData } = QueryHandler({
    key: `${api.getSessions}-${chairmanData.id}`,
    url: api.getSessions,
  });

  const { data, isLoading } = QueryHandler({
    key: `${api.getStudentGeneralReport}-${chairmanData.id}-${admitNo}-${sessionId}`,
    url: api.getStudentGeneralReport,
    data: {
      admit_no: admitNo,
      session_id: sessionId || chairmanData.session_id,
    },
  });

  // APPLY (MAIN SCREEN BUTTON)
  const handleApply = () => {
    setAdmitNo(tempAdmitNo);
    setSessionId(tempSession);
  };

  // RESET (MAIN SCREEN BUTTON)
  const handleReset = () => {
    setTempAdmitNo("");
    setTempSession(chairmanData.session_id);
    setAdmitNo("");
    setSessionId(chairmanData.session_id);
  };

  const getSessionLabel = (id) =>
    sessionsData?.sessionlist?.find((s) => s.id === id)?.session;

  const isNoData =
    !data?.student_detail &&
    !data?.month_totals &&
    (!data?.exam_result || data.exam_result.length === 0) &&
    (!data?.subject_report || data.subject_report.length === 0) &&
    (!data?.achievement || data.achievement.length === 0) &&
    (!data?.complaint || data.complaint.length === 0);

  return (
    <Screen title="General Report" backArrow>
      <View style={ConstantStyles.mainView}>
        {/* ================= FILTER BOX (MAIN SCREEN) ================= */}
        <View style={styles.filterBox}>
          {/* ADMISSION NO INPUT (MAIN SCREEN) */}
          <TextInput
            placeholder="Enter Admission Number"
            value={tempAdmitNo}
            onChangeText={setTempAdmitNo}
            style={styles.input}
            keyboardType="numeric"
          />

          {/* SESSION DROPDOWN (MAIN SCREEN BUTTON) */}
          <TouchableOpacity
            style={styles.button}
            onPress={() => setActiveDropdown("session")}
          >
            <View style={styles.buttonContent}>
              <Text style={styles.buttonValue}>
                {getSessionLabel(tempSession) || "Select Session"}
              </Text>
              <MaterialIcons name="arrow-drop-down" size={22} />
            </View>
          </TouchableOpacity>

          {/* APPLY / RESET (MAIN SCREEN) */}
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
          {!isLoading && isNoData ? (
            <NoData />
          ) : (
            <ScrollView showsVerticalScrollIndicator={false}>
              {data?.student_detail && (
                <StudentDetailTable student={data.student_detail} />
              )}

              {/* {data?.fee_summary && (
              <FeeSummaryTable feeSummary={data.fee_summary} />
            )} */}

              {data?.month_totals && (
                <AttendanceTable monthTotals={data.month_totals} />
              )}

              {data?.exam_result?.length > 0 && (
                <ExamResultTable examResults={data.exam_result} />
              )}

              {data?.subject_report?.length > 0 && (
                <SubjectReportTable subjectReport={data.subject_report} />
              )}

              {data?.achievement?.length > 0 && (
                <AchievementTable achievements={data.achievement} />
              )}

              {data?.complaint?.length > 0 && (
                <ComplaintTable complaints={data.complaint} />
              )}
            </ScrollView>
          )}
          <Loader visible={isLoading} />
        </View>
      </View>

      {/* ================= SESSION MODAL ONLY ================= */}
      <Modal
        visible={activeDropdown === "session"}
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
            <Text style={styles.modalTitle}>Select Session</Text>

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
              data={sessionsData?.sessionlist || []}
              keyExtractor={(item) => item.id.toString()}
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
          </View>
        </TouchableOpacity>
      </Modal>
    </Screen>
  );
};

export default GeneralReport;

const styles = StyleSheet.create({
  // ================= MAIN FILTER BOX =================
  filterBox: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },

  input: {
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    fontSize: 14,
    color: "#000",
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
    color: "#000",
  },

  // ================= ACTION BUTTONS =================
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

  resetButtonText: {
    color: colors.darkRed,
    fontWeight: "600",
    fontSize: 14,
  },

  applyButton: {
    flex: 1,
    backgroundColor: colors.darkRed,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },

  applyButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },

  // ================= TABLE CARD =================
  tableCard: {
    backgroundColor: colors.white,
    flex: 1,
    marginTop: 10,
  },

  // ================= MODAL =================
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
    textAlign: "center",
    color: "#000",
  },

  // ================= LIST ITEMS =================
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
    fontWeight: "700",
    fontSize: 16,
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
