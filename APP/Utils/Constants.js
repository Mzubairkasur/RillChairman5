import Feather from "react-native-vector-icons/Feather";
import AntDesign from "react-native-vector-icons/AntDesign";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import Ionicons from "react-native-vector-icons/Ionicons";
import colors from "./Colors";
import { moderateScale } from "react-native-size-matters";
import { routes } from "./Routes";

const iconSize = moderateScale(35);
const iconColor = colors.black;

const goldCardTheme = {
  colors: ["#F8D36C", "#FFF0B6", "#FFFFFF"],
  borderColor: "#E5C45D",
};

const silverCardTheme = {
  colors: ["#C9CBD1", "#EEF0F4", "#FFFFFF"],
  borderColor: "#AEB3BC",
};

const buildMenuButton = ({ title, icon, route, theme, isStar = false }) => ({
  title,
  icon,
  colors: theme.colors,
  borderColor: theme.borderColor,
  route,
  isStar,
});

export const appVersion = {
  android: 1.0,
  ios: 1.0,
};

export const menuButtons = [
  buildMenuButton({
    title: "Branch-Wise Strength",
    icon: (
      <MaterialCommunityIcons
        name="card-account-details-star-outline"
        size={iconSize}
        color={iconColor}
      />
    ),
    route: routes.branchStrength,
    theme: goldCardTheme,
  }),
  buildMenuButton({
    title: "Class-Wise Strength",
    icon: <AntDesign name="calendar" size={iconSize} color={iconColor} />,
    route: routes.classWiseAttendance,
    theme: silverCardTheme,
  }),

  buildMenuButton({
    title: "Branch-Wise Class Strength",
    icon: <AntDesign name="calendar" size={iconSize} color={iconColor} />,
    route: routes.branchWiseClassStrength,
    theme: goldCardTheme,
  }),

  buildMenuButton({
    title: "Admission Left",
    icon: <AntDesign name="book" size={iconSize} color={iconColor} />,
    route: routes.admissionLeft,
    theme: silverCardTheme,
  }),

  buildMenuButton({
    title: "Student Attendance",
    icon: <AntDesign name="calendar" size={iconSize} color={iconColor} />,
    route: routes.studentAttendance,
    theme: goldCardTheme,
  }),
  buildMenuButton({
    title: "Branch Daily Attendance",
    icon: <AntDesign name="calendar" size={iconSize} color={iconColor} />,
    route: routes.branchWiseAttendance,
    theme: silverCardTheme,
  }),
  buildMenuButton({
    title: "Teacher Attendance",
    icon: <AntDesign name="calendar" size={iconSize} color={iconColor} />,
    route: routes.teacherAttendance,
    theme: goldCardTheme,
  }),
  buildMenuButton({
    title: "Daily Income Expense",
    icon: <Feather name="clipboard" size={iconSize} color={iconColor} />,
    route: routes.dailyIncomeExpense,
    theme: silverCardTheme,
  }),
  buildMenuButton({
    title: "Yearly Income Expense",
    icon: <Feather name="clipboard" size={iconSize} color={iconColor} />,
    route: routes.yearlyIncomeExpense,
    theme: goldCardTheme,
  }),
  buildMenuButton({
    title: "Branch Income Expense",
    icon: <Feather name="clipboard" size={iconSize} color={iconColor} />,
    route: routes.branchIncomeExpense,
    theme: silverCardTheme,
  }),
  buildMenuButton({
    title: "Branch-Wise Annual",
    icon: (
      <MaterialCommunityIcons
        name="timetable"
        size={iconSize}
        color={iconColor}
      />
    ),
    route: routes.branchWiseSummary,
    theme: goldCardTheme,
  }),
  buildMenuButton({
    title: "General Report",
    icon: <Ionicons name="book-outline" size={iconSize} color={iconColor} />,
    route: routes.generalReport,
    theme: silverCardTheme,
  }),
];
