import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Splash from "../Screens/Splash/Splash";
import { routes } from "../Utils/Routes";
import Login from "../Screens/Login/Login";
import BotttomNavigationChairman from "./BottomNavigationChairman";
import GeneralReport from "../Screens/GeneralReport/GeneralReport";
import Summary from "../Screens/Summary/Summary";
import IncomeExpense from "../Screens/IncomeExpense/IncomeExpense";
import TeacherAttendance from "../Screens/TeacherAttendance/TeacherAttendance";
import StudentAttendance from "../Screens/StudentAttendance/StudentAttendance";
import AdmissionLeft from "../Screens/AdmissionLeft/AdmissionLeft";
import BranchStrength from "../Screens/BranchStrength/BranchStrength";
import YearlyIncomeExpense from "../Screens/YearlyIncomeExpense/YearlyIncomeExpense";
import DailyIncomeExpense from "../Screens/DailyIncomeExpense/DailyIncomeExpense";
import BranchIncomeExpense from "../Screens/BranchIncomeExpense/BranchIncomeExpense";
import BranchWiseSummary from "../Screens/BranchWiseSummary/BranchWiseSummary";
import BranchWiseAttendance from "../Screens/BranchWiseAttendance/BranchWiseAttendance";
import ClassWiseBranchStrength from "../Screens/ClassWiseBranchStrength/ClassWiseBranchStrength";
import BranchWiseClassStrength from "../Screens/BranchWiseClassStrength/BranchWiseClassStrength";

const stack = createNativeStackNavigator();

const RootNavigator = () => {
  return (
    <stack.Navigator screenOptions={{ headerShown: false }}>
      <stack.Screen
        name={routes.splash}
        component={Splash}
        options={{ orientation: "portrait" }}
      />
      <stack.Screen
        name={routes.login}
        component={Login}
        options={{ orientation: "portrait", animation: "fade" }}
      />
      <stack.Screen
        name={routes.bottomTabsChairman}
        component={BotttomNavigationChairman}
        options={{ orientation: "portrait", animation: "slide_from_right" }}
      />
      <stack.Screen
        name={routes.branchStrength}
        component={BranchStrength}
        options={{ orientation: "portrait", animation: "fade" }}
      />
      <stack.Screen
        name={routes.admissionLeft}
        component={AdmissionLeft}
        options={{ orientation: "portrait", animation: "fade" }}
      />
      <stack.Screen
        name={routes.studentAttendance}
        component={StudentAttendance}
        options={{ orientation: "portrait", animation: "fade" }}
      />
      <stack.Screen
        name={routes.teacherAttendance}
        component={TeacherAttendance}
        options={{ orientation: "portrait", animation: "fade" }}
      />

      <stack.Screen
        name={routes.branchWiseAttendance}
        component={BranchWiseAttendance}
        options={{ orientation: "portrait", animation: "fade" }}
      />

      <stack.Screen
        name={routes.classWiseAttendance}
        component={ClassWiseBranchStrength}
        options={{ orientation: "portrait", animation: "fade" }}
      />

      <stack.Screen
        name={routes.branchWiseClassStrength}
        component={BranchWiseClassStrength}
        options={{ orientation: "portrait", animation: "fade" }}
      />

      <stack.Screen
        name={routes.dailyIncomeExpense}
        component={DailyIncomeExpense}
        options={{ orientation: "portrait", animation: "fade" }}
      />

      <stack.Screen
        name={routes.yearlyIncomeExpense}
        component={YearlyIncomeExpense}
        options={{ orientation: "portrait", animation: "fade" }}
      />

      <stack.Screen
        name={routes.branchIncomeExpense}
        component={BranchIncomeExpense}
        options={{ orientation: "portrait", animation: "fade" }}
      />

      <stack.Screen
        name={routes.incomeExpense}
        component={IncomeExpense}
        options={{ orientation: "portrait", animation: "fade" }}
      />

      <stack.Screen
        name={routes.summary}
        component={Summary}
        options={{ orientation: "portrait", animation: "fade" }}
      />

      <stack.Screen
        name={routes.branchWiseSummary}
        component={BranchWiseSummary}
        options={{ orientation: "portrait", animation: "fade" }}
      />

      <stack.Screen
        name={routes.generalReport}
        component={GeneralReport}
        options={{ orientation: "portrait", animation: "fade" }}
      />
    </stack.Navigator>
  );
};

export default RootNavigator;
