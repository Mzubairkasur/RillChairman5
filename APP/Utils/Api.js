// export const homePageUrl = "https://ckceducationalnetwork.com/";
// const authUrl = "https://ckceducationalnetwork.com/api/";
// const baseUrl = "https://ckceducationalnetwork.com/api/chairman/";
export const homePageUrl = "https://rills.edu.pk/";
const authUrl = "https://rills.edu.pk/api/";
const baseUrl = "https://rills.edu.pk/api/chairman/";

export const headers = {
  "Content-Type": "application/json",
};

export const api = {
  login: `${authUrl}auth/login`,
  getStudentProfile: `${baseUrl}getStudentProfile`,
  getBranchs: `${baseUrl}getBranchs`,
  getSessions: `${baseUrl}getSessions`,
  getclass: `${baseUrl}getclass`,
  getsection: `${baseUrl}getsection`,
  getFeesType: `${baseUrl}getFeesType`,
  getPeriodType: `${baseUrl}getPeriodType`,
  getBranchStrength: `${baseUrl}getBranchStrength`,
  getBranchAttendance: `${baseUrl}getBranchAttendance`,
  getBranchDailyAttendance: `${baseUrl}getBranchDailyAttendance`,
  getBranchStaffAttendance: `${baseUrl}getBranchStaffAttendance`,
  getClassWiseBranchStrength: `${baseUrl}getClassWiseBranchStrength`,
  getBranchWiseClassStrength: `${baseUrl}getBranchWiseClassStrength`,
  getDailyIncomeExpenses: `${baseUrl}getDailyIncomeExpenses`,
  getYealyIncomeExpenses: `${baseUrl}getYealyIncomeExpenses`,
  getBranchWiseIncomeExpenses: `${baseUrl}getBranchWiseIncomeExpenses`,
  getStudentGeneralReport: `${baseUrl}getStudentGeneralReport`,
  getBranchAdmitLeft: `${baseUrl}getBranchAdmitLeft`,
  getBranchWiseSummary: `${baseUrl}getBranchWiseSummary`,
};
