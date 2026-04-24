// import {
//   StyleSheet,
//   Text,
//   View,
//   TouchableOpacity,
//   StatusBar,
//   ImageBackground,
//   Modal,
// } from "react-native";
// import React, { useCallback, useEffect, useState } from "react";
// import { ConstantStyles } from "../../Utils/ConstantStyles";
// import { moderateScale, scale, verticalScale } from "react-native-size-matters";
// import colors from "../../Utils/Colors";
// import { ScrollView } from "react-native-virtualized-view";
// import LinearGradient from "react-native-linear-gradient";
// import EvilIcons from "react-native-vector-icons/EvilIcons";
// import AntDesign from "react-native-vector-icons/AntDesign";
// import Ionicons from "react-native-vector-icons/Ionicons";
// import Entypo from "react-native-vector-icons/Entypo";
// import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
// import Feather from "react-native-vector-icons/Feather";

// import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
// import FontAwesome from "react-native-vector-icons/FontAwesome";
// import MaterialIcons from "react-native-vector-icons/MaterialIcons";
// import { useDispatch, useSelector } from "react-redux";
// import Images from "../../Utils/Image";
// import { routes } from "../../Utils/Routes";
// import { useSafeAreaInsets } from "react-native-safe-area-context";
// import { api, homePageUrl } from "../../Utils/Api";
// import { Image } from "react-native-elements";
// import RoundButton from "../../Component/RoundButton";
// import useCheckStatus, {
//   useCheckUserStatus,
// } from "../../Hooks/StatusCheckHook";
// import { setChildData, setParentData } from "../../redux/actions/authActions";
// import { StackActions, useFocusEffect } from "@react-navigation/native";
// import AlertModal from "../../Component/AlertModal";
// import { useUpdateFcmToken } from "../../Hooks/FcmTokenUpdate";
// import NotificationIcon from "../../Component/Count";
// import QueryHandler from "../../Services/Queries/QueryHandler";

// const brownShade = "red";
// // const blueShade = '#0098db';
// const blueShade = "#a70000";
// const brownShades = [brownShade, "#fa6b6b", colors.white];
// const blueShades = [blueShade, "#fa6b6b", colors.white];

// const ChildHome = (props) => {
//   const insets = useSafeAreaInsets();

//   const parentData = useSelector((state) => state.auth.parentData);

//   const childData = useSelector((state) => state.auth.childData);
//   const iconSize = moderateScale(35);

//   const firstColor = "white";
//   const secondColor = "white";

//   const [notificationCount, setNotificationCount] = useState(0);
//   const [noticeBoardCount, setNoticeBoardCount] = useState(0);
//   const isBirthdayToday = (dbDate) => {
//     const today = new Date();
//     const db = new Date(dbDate);

//     return (
//       today.getDate() === db.getDate() && today.getMonth() === db.getMonth()
//     );
//   };

//   const [showLogoutModal, setShowLogoutModal] = useState(false);
//   const [showBirthday, setShowBirthday] = useState(false);

//   useEffect(() => {
//     const dbDate = "2025-09-02"; // 🎂 birthday stored in DB
//     if (isBirthdayToday(childData?.dob)) {
//       setShowBirthday(true);
//     }
//   }, []);

//   const dispatch = useDispatch();

//   const handleLogout = async () => {
//     setShowLogoutModal(false);
//     dispatch(setParentData(null));
//     dispatch(setChildData(null));
//     props.navigation.dispatch(StackActions.replace(routes.login));
//     await AsyncStorage.clear();
//   };

//   useUpdateFcmToken(childData?.student_id, "student");

//   useCheckUserStatus(
//     childData?.id,
//     childData?.role,
//     setShowLogoutModal,
//     handleLogout
//   );

//   const onError = (err) => {
//     console.log("onError ==>", err);
//     showWarning("Something went wrong. Please try again");
//   };

//   const {
//     data: notification,
//     isLoading,
//     loading,
//     refetch,
//   } = QueryHandler({
//     key: `${api.getNotifications}-${"student"}`,
//     url: api.getNotifications,
//     data: {
//       type: "student",
//       brc_id: childData?.brc_id,
//       session_id: childData?.session_id,
//       student_session_id: childData?.student_session_id,
//     },
//     whenError: onError,
//   });

//   const {
//     data: noticeboard,
//     isLoading: isLoad,
//     loading: load,
//     refetch: isReFetch,
//   } = QueryHandler({
//     key: `${api.getNoticeboard}-${"students"}`,
//     url: api.getNoticeboard,
//     data: {
//       type: "student",
//       brc_id: childData?.brc_id,
//       session_id: childData?.session_id,
//       student_id: childData?.student_id,
//     },
//     whenError: onError,
//   });

//   useFocusEffect(
//     useCallback(() => {
//       refetch();
//       isReFetch();
//     }, [refetch, isReFetch])
//   );

//   useEffect(() => {
//     if (notification?.data && notification.data.length > 0) {
//       // Count all items where read_id === "xxx"
//       const count = notification.data.filter(
//         (item) => item.read_id === "xxx"
//       ).length;
//       setNotificationCount(count);
//     } else {
//       setNotificationCount(0);
//     }

//     if (noticeboard?.data && noticeboard.data.length > 0) {
//       // Count all items where read_id === "xxx"
//       const count = noticeboard.data.filter(
//         (item) => item.read_id === "xxx"
//       ).length;
//       setNoticeBoardCount(count);
//     } else {
//       setNoticeBoardCount(0);
//     }
//   }, [notification, noticeboard]);

//   return (
//     <ImageBackground
//       source={Images.Background}
//       style={{
//         flex: 1,
//         paddingTop: insets.top,
//       }}
//       resizeMode="cover"
//     >
//       <StatusBar
//         animated={true}
//         backgroundColor={colors.transparent}
//         translucent={true}
//         barStyle={"light-content"}
//       />

//       <View style={styles.arrow}>
//         {parentData?.role === "parent" ? (
//           <View style={styles.iconFlex}>
//             <RoundButton
//               icon={
//                 <MaterialIcons
//                   name={"keyboard-arrow-left"}
//                   size={moderateScale(28)}
//                   color="white"
//                 />
//               }
//               onPress={() => props.navigation.goBack()}
//             />
//             <View style={styles.iconFourFlex}>
//               {/* <RoundButton
//                 customStyle={styles.marginLeft}
//                 icon={
//                   <Ionicons
//                     name={'chatbox-ellipses-outline'}
//                     size={moderateScale(20)}
//                     color="white"
//                   />
//                 }
//                 onPress={() => props.navigation.navigate(routes.chatList, { roleType: "student" })}
//               />

//               <RoundButton
//                 customStyle={styles.marginLeft}
//                 icon={
//                   <MaterialCommunityIcons
//                     name="card-account-details-star-outline"
//                     size={moderateScale(18)}
//                     color="white"
//                   />
//                 }
//                 onPress={() => props.navigation.navigate(routes.noticeBoard, { roleType: "student" })}
//               />

//               <RoundButton
//                 customStyle={styles.marginLeft}
//                 icon={
//                   <FontAwesome5
//                     name={'birthday-cake'}
//                     size={moderateScale(18)}
//                     color="white"
//                   />
//                 }
//                 onPress={() => props.navigation.navigate(routes.birthday, { roleType: "student" })}
//               />
//               <RoundButton
//                 customStyle={styles.marginLeft}
//                 icon={
//                   <Ionicons
//                     name={'notifications-outline'}
//                     size={moderateScale(20)}
//                     color="white"
//                   />
//                 }
//                 onPress={() => props.navigation.navigate(routes.notificions, { roleType: "student" })}
//               /> */}

//               {/* <NotificationIcon
//                 count={0}
//                 onPress={() => props.navigation.navigate(routes.chatList, { roleType: "student" })}
//                 icon={
//                   <Ionicons
//                     name={'chatbox-ellipses-outline'}
//                     size={moderateScale(20)}
//                     color="white"
//                   />
//                 }
//               /> */}
//               <NotificationIcon
//                 count={noticeBoardCount}
//                 onPress={() =>
//                   props.navigation.navigate(routes.noticeBoard, {
//                     roleType: "student",
//                   })
//                 }
//                 icon={
//                   <MaterialCommunityIcons
//                     name="card-account-details-star-outline"
//                     size={moderateScale(18)}
//                     color="white"
//                   />
//                 }
//               />

//               <NotificationIcon
//                 count={0}
//                 onPress={() =>
//                   props.navigation.navigate(routes.birthday, {
//                     roleType: "student",
//                   })
//                 }
//                 icon={
//                   <FontAwesome5
//                     name={"birthday-cake"}
//                     size={moderateScale(18)}
//                     color="white"
//                   />
//                 }
//               />
//               <NotificationIcon
//                 count={notificationCount}
//                 onPress={() =>
//                   props.navigation.navigate(routes.notificions, {
//                     roleType: "student",
//                   })
//                 }
//                 icon={
//                   <Ionicons
//                     name={"notifications-outline"}
//                     size={moderateScale(20)}
//                     color="white"
//                   />
//                 }
//               />
//             </View>
//           </View>
//         ) : (
//           <View style={styles.iconFlex}>
//             <TouchableOpacity onPress={() => props.navigation.openDrawer()}>
//               <Ionicons
//                 name="menu-outline"
//                 color={colors.black}
//                 size={moderateScale(25)}
//               />
//             </TouchableOpacity>
//             <View style={styles.iconFourFlex}>
//               {/* <RoundButton
//                 customStyle={styles.marginLeft}
//                 icon={
//                   <Ionicons
//                     name={'chatbox-ellipses-outline'}
//                     size={moderateScale(20)}
//                     color="white"
//                   />
//                 }
//                 onPress={() => props.navigation.navigate(routes.chatList)}
//               /> */}
//               {/* <RoundButton
//                 customStyle={styles.marginLeft}
//                 icon={
//                   <MaterialCommunityIcons
//                     name="card-account-details-star-outline"
//                     size={moderateScale(18)}
//                     color="white"
//                   />
//                 }
//                 onPress={() => props.navigation.navigate(routes.noticeBoard, { roleType: "student" })}
//               />

//               <RoundButton
//                 customStyle={styles.marginLeft}
//                 icon={
//                   <FontAwesome5
//                     name={'birthday-cake'}
//                     size={moderateScale(18)}
//                     color="white"
//                   />
//                 }
//                 onPress={() => props.navigation.navigate(routes.birthday, { roleType: "student" })}
//               />
//               <RoundButton
//                 customStyle={styles.marginLeft}
//                 icon={
//                   <Ionicons
//                     name={'notifications-outline'}
//                     size={moderateScale(20)}
//                     color="white"
//                   />
//                 }
//                 onPress={() => props.navigation.navigate(routes.notificions, { roleType: "student" })}
//               /> */}

//               <NotificationIcon
//                 count={0}
//                 onPress={() =>
//                   props.navigation.navigate(routes.noticeBoard, {
//                     roleType: "student",
//                   })
//                 }
//                 icon={
//                   <MaterialCommunityIcons
//                     name="card-account-details-star-outline"
//                     size={moderateScale(18)}
//                     color="white"
//                   />
//                 }
//               />

//               <NotificationIcon
//                 count={0}
//                 onPress={() =>
//                   props.navigation.navigate(routes.birthday, {
//                     roleType: "student",
//                   })
//                 }
//                 icon={
//                   <FontAwesome5
//                     name={"birthday-cake"}
//                     size={moderateScale(18)}
//                     color="white"
//                   />
//                 }
//               />
//               <NotificationIcon
//                 count={0}
//                 onPress={() =>
//                   props.navigation.navigate(routes.notificions, {
//                     roleType: "student",
//                   })
//                 }
//                 icon={
//                   <Ionicons
//                     name={"notifications-outline"}
//                     size={moderateScale(20)}
//                     color="white"
//                   />
//                 }
//               />
//             </View>
//           </View>
//         )}
//       </View>

//       <View style={styles.header}>
//         <Image
//           source={
//             childData?.image
//               ? { uri: homePageUrl + childData.image, cache: "reload" }
//               : childData?.gender === "Male"
//               ? Images.MaleAvatar
//               : Images.FemaleAvatar
//           }
//           resizeMode="stretch"
//           style={styles.cardImg}
//         />

//         {/* <Image
//           source={{uri: homePageUrl + childData?.image}}
//           resizeMode="stretch"
//           style={styles.cardImg}
//           PlaceholderContent={
//             <Image
//               source={
//                 childData?.gender === 'Male'
//                   ? Images.MaleAvatar
//                   : Images.FemaleAvatar
//               }
//               style={styles.cardImg}
//             />
//           }
//         /> */}

//         <View style={styles.nameContainer}>
//           <Text
//             style={[styles.headertextone, { marginTop: 0 }]}
//             numberOfLines={1}
//           >
//             {childData?.name ? childData?.name : childData?.name}
//           </Text>

//           <View style={{ flexDirection: "row" }}>
//             {/* <Text style={styles.headertexttwo}>Admission no: </Text> */}
//             <Text style={styles.headertexttwo} numberOfLines={1}>
//               {childData?.admission_no}
//             </Text>
//           </View>
//           <View style={{ flexDirection: "row" }}>
//             {/* <Text style={styles.headertexttwo}>Class: </Text> */}
//             <Text style={styles.headertexttwo} numberOfLines={1}>
//               {childData?.class} ({childData?.section})
//             </Text>
//           </View>

//           {/* <View style={{ flexDirection: 'row' }}>
//             <Text style={styles.headertexttwo}>Section: </Text>
//             <Text style={styles.headertexttwo} numberOfLines={1}>
//               {childData?.section}
//             </Text>
//           </View> */}
//         </View>

//         {/* <Image
//           source={{ uri: homePageUrl + childData?.image }}
//           resizeMode='stretch'
//           style={styles.cardImg}
//           PlaceholderContent={
//             <Image
//               source={
//                 childData?.gender === 'Male'
//                   ? Images.MaleAvatar
//                   : Images.FemaleAvatar
//               }
//               style={styles.cardImg}
//             />
//           }
//         /> */}
//       </View>

//       <View style={[styles.firstRow, { zIndex: 1 }]}>
//         <View style={styles.rowContainer}>
//           {/* <Image
//             source={{ uri: homePageUrl + childData?.image }}
//             resizeMode='stretch'
//             style={styles.cardImg}
//             PlaceholderContent={
//               <Image
//                 source={
//                   childData?.gender === 'Male'
//                     ? Images.MaleAvatar
//                     : Images.FemaleAvatar
//                 }
//                 style={styles.cardImg}
//               />
//             }
//           /> */}
//           {/* <Text
//             style={styles.rowContainerTxt}
//             numberOfLines={1}>{`${childData?.att_age}%`}</Text>
//           <Text style={styles.rowContainerHeading}>Attendance</Text> */}
//         </View>
//       </View>

//       <View style={[ConstantStyles.mainView, styles.mainViewAddition]}>
//         <ScrollView style={{ flex: 1 }}>
//           <View style={styles.firstRow}>
//             <TouchableOpacity
//               style={{ ...styles.studentBtnTouch }}
//               onPress={() => props.navigation.navigate(routes.myProfile)}
//             >
//               <LinearGradient
//                 colors={brownShades}
//                 start={{ x: 0.5, y: 0 }}
//                 end={{ x: 0.5, y: 1 }}
//                 // locations={[0.1, 0.8]}
//                 style={[styles.studentBtn, { borderColor: brownShade }]}
//               >
//                 <View style={styles.iconBtn}>
//                   <Feather name="users" size={iconSize} color={firstColor} />
//                   {/* <Text style={styles.studentBtnTxt}>My Profile</Text> */}
//                 </View>
//                 <Text style={styles.studentBtnTxt}>My Profile</Text>
//               </LinearGradient>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={styles.studentBtnTouch}
//               onPress={() => props.navigation.navigate(routes.attendance)}
//             >
//               <LinearGradient
//                 colors={blueShades}
//                 start={{ x: 0.5, y: 0 }}
//                 end={{ x: 0.5, y: 1 }}
//                 // locations={[0.1, 0.8]}
//                 style={[styles.studentBtn, { borderColor: blueShade }]}
//               >
//                 <View style={styles.iconBtn}>
//                   <AntDesign
//                     name="calendar"
//                     size={iconSize}
//                     color={secondColor}
//                   />
//                 </View>
//                 <Text style={styles.studentBtnTxt}>Attendance</Text>
//               </LinearGradient>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={styles.studentBtnTouch}
//               onPress={() => props.navigation.navigate(routes.timetable)}
//             >
//               <LinearGradient
//                 colors={brownShades}
//                 start={{ x: 0.5, y: 0 }}
//                 end={{ x: 0.5, y: 1 }}
//                 // locations={[0.1, 0.8]}
//                 style={[styles.studentBtn, { borderColor: brownShade }]}
//               >
//                 <View style={styles.iconBtn}>
//                   <MaterialCommunityIcons
//                     name="timetable"
//                     size={iconSize}
//                     color={firstColor}
//                   />
//                 </View>
//                 <Text style={styles.studentBtnTxt}>Timetable</Text>
//               </LinearGradient>
//             </TouchableOpacity>
//           </View>

//           <View style={styles.firstRow}>
//             <TouchableOpacity
//               style={styles.studentBtnTouch}
//               onPress={() => props.navigation.navigate(routes.achievementList)}
//             >
//               <LinearGradient
//                 colors={blueShades}
//                 start={{ x: 0.5, y: 0 }}
//                 end={{ x: 0.5, y: 1 }}
//                 // locations={[0.1, 0.8]}
//                 style={[styles.studentBtn, { borderColor: blueShade }]}
//               >
//                 <View style={styles.iconBtn}>
//                   <Ionicons
//                     name="trophy-outline"
//                     size={iconSize}
//                     color={secondColor}
//                   />
//                 </View>
//                 <Text style={styles.studentBtnTxt}>Achievement</Text>
//               </LinearGradient>
//             </TouchableOpacity>
//             {/* <TouchableOpacity
//               style={styles.studentBtnTouch}
//               onPress={() => props.navigation.navigate(routes.leavesList)}>
//               <LinearGradient
//                 colors={blueShades}
//                 start={{x: 0.5, y: 0}}
//                 end={{x: 0.5, y: 1}}
//                 // locations={[0.1, 0.8]}
//                 style={[styles.studentBtn, {borderColor: blueShade}]}>
//                 <View style={styles.iconBtn}>
//                   <Ionicons
//                     name="reader-outline"
//                     size={iconSize}
//                     color={secondColor}
//                   />
//                 </View>
//                 <Text style={styles.studentBtnTxt}>Apply Leave</Text>
//               </LinearGradient>
//             </TouchableOpacity> */}

//             <TouchableOpacity
//               style={styles.studentBtnTouch}
//               onPress={() => props.navigation.navigate(routes.syllabus)}
//             >
//               <LinearGradient
//                 colors={brownShades}
//                 start={{ x: 0.5, y: 0 }}
//                 end={{ x: 0.5, y: 1 }}
//                 // locations={[0.1, 0.8]}
//                 style={[styles.studentBtn, { borderColor: brownShade }]}
//               >
//                 <View style={styles.iconBtn}>
//                   <AntDesign name="book" size={iconSize} color={firstColor} />
//                 </View>
//                 <Text style={styles.studentBtnTxt}>Syllabus</Text>
//               </LinearGradient>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={styles.studentBtnTouch}
//               onPress={() => props.navigation.navigate(routes.examResult)}
//             >
//               <LinearGradient
//                 colors={blueShades}
//                 start={{ x: 0.5, y: 0 }}
//                 end={{ x: 0.5, y: 1 }}
//                 // locations={[0.1, 0.8]}
//                 style={[styles.studentBtn, { borderColor: blueShade }]}
//               >
//                 <View style={styles.iconBtn}>
//                   <MaterialCommunityIcons
//                     name="card-account-details-star-outline"
//                     size={iconSize}
//                     color={secondColor}
//                   />
//                 </View>
//                 <Text style={styles.studentBtnTxt}>Exams Result</Text>
//               </LinearGradient>
//             </TouchableOpacity>
//           </View>

//           {/* <View style={styles.firstRow}> */}
//           {/* <TouchableOpacity
//               style={styles.studentBtnTouch}
//               onPress={() => props.navigation.navigate(routes.onlineExam)}
//             >
//               <LinearGradient
//                 colors={brownShades}
//                 start={{ x: 0.5, y: 0 }}
//                 end={{ x: 0.5, y: 1 }}
//                 // locations={[0.1, 0.8]}
//                 style={[styles.studentBtn, { borderColor: brownShade }]}>
//                 <View style={styles.iconBtn}>
//                   <MaterialCommunityIcons name="monitor-edit" size={moderateScale(35)} color="white" />
//                   <Text style={styles.studentBtnTxt}>Online Exam</Text>
//                 </View>
//               </LinearGradient>
//             </TouchableOpacity> */}

//           {/* </View> */}

//           <View style={styles.firstRow}>
//             <TouchableOpacity
//               style={styles.studentBtnTouch}
//               onPress={() => props.navigation.navigate(routes.grooming)}
//             >
//               <LinearGradient
//                 colors={brownShades}
//                 start={{ x: 0.5, y: 0 }}
//                 end={{ x: 0.5, y: 1 }}
//                 // locations={[0.1, 0.8]}
//                 style={[styles.studentBtn, { borderColor: brownShade }]}
//               >
//                 <View style={styles.iconBtn}>
//                   <MaterialCommunityIcons
//                     name="card-account-details-star-outline"
//                     size={iconSize}
//                     color={firstColor}
//                   />
//                 </View>
//                 <Text style={styles.studentBtnTxt}>Grooming Analysis</Text>
//               </LinearGradient>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={styles.studentBtnTouch}
//               onPress={() => props.navigation.navigate(routes.complaintList)}
//             >
//               <LinearGradient
//                 colors={blueShades}
//                 start={{ x: 0.5, y: 0 }}
//                 end={{ x: 0.5, y: 1 }}
//                 // locations={[0.1, 0.8]}
//                 style={[styles.studentBtn, { borderColor: blueShade }]}
//               >
//                 <View style={styles.iconBtn}>
//                   <MaterialIcons
//                     name="warning-amber"
//                     size={iconSize}
//                     color={secondColor}
//                   />
//                 </View>
//                 <Text style={styles.studentBtnTxt}>Complaints</Text>
//               </LinearGradient>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={styles.studentBtnTouch}
//               onPress={() => props.navigation.navigate(routes.library)}
//             >
//               <LinearGradient
//                 colors={brownShades}
//                 start={{ x: 0.5, y: 0 }}
//                 end={{ x: 0.5, y: 1 }}
//                 // locations={[0.1, 0.8]}
//                 style={[styles.studentBtn, { borderColor: brownShade }]}
//               >
//                 <View style={styles.iconBtn}>
//                   <AntDesign name="book" size={iconSize} color={firstColor} />
//                 </View>
//                 <Text style={styles.studentBtnTxt}>Library</Text>
//               </LinearGradient>
//             </TouchableOpacity>
//           </View>

//           <View style={styles.firstRow}>
//             <TouchableOpacity
//               style={styles.studentBtnTouch}
//               onPress={() => props.navigation.navigate(routes.generalReport)}
//             >
//               <LinearGradient
//                 colors={blueShades}
//                 start={{ x: 0.5, y: 0 }}
//                 end={{ x: 0.5, y: 1 }}
//                 // locations={[0.1, 0.8]}
//                 style={[styles.studentBtn, { borderColor: blueShade }]}
//               >
//                 <View style={styles.iconBtn}>
//                   <Feather
//                     name="file-text"
//                     size={moderateScale(35)}
//                     color="white"
//                   />
//                 </View>
//                 <Text style={styles.studentBtnTxt}>General Report</Text>
//               </LinearGradient>
//             </TouchableOpacity>

//             {/* <TouchableOpacity
//               style={styles.studentBtnTouch}
//               onPress={() => props.navigation.navigate(routes.downloadCenter)}>
//               <LinearGradient
//                 colors={brownShades}
//                 start={{ x: 0.5, y: 0 }}
//                 end={{ x: 0.5, y: 1 }}
//                 // locations={[0.1, 0.8]}
//                 style={[styles.studentBtn, { borderColor: brownShade }]}>
//                 <View style={styles.iconBtn}>
//                   <Ionicons
//                     name="cloud-download-outline"
//                     size={moderateScale(35)}
//                     color="white"
//                   />
//                   <Text style={styles.studentBtnTxt}>Download Center</Text>
//                 </View>
//               </LinearGradient>
//             </TouchableOpacity> */}

//             {/* <TouchableOpacity
//               style={styles.studentBtnTouch}
//               onPress={() => props.navigation.navigate(routes.library)}>
//               <LinearGradient
//                 colors={blueShades}
//                 start={{ x: 0.5, y: 0 }}
//                 end={{ x: 0.5, y: 1 }}
//                 // locations={[0.1, 0.8]}
//                 style={[styles.studentBtn, { borderColor: blueShade }]}>
//                 <View style={styles.iconBtn}>
//                   <AntDesign name="book" size={moderateScale(40)} color="white" />
//                   <Text style={styles.studentBtnTxt}>Library</Text>
//                 </View>
//               </LinearGradient>
//             </TouchableOpacity> */}
//           </View>

//           {/* <View style={styles.firstRow}>
//             <TouchableOpacity
//               style={styles.studentBtnTouch}
//               onPress={() => props.navigation.navigate(routes.videoTutorialList)}>
//               <LinearGradient
//                 colors={blueShades}
//                 start={{ x: 0.5, y: 0 }}
//                 end={{ x: 0.5, y: 1 }}
//                 // locations={[0.1, 0.8]}
//                 style={[styles.studentBtn, { borderColor: blueShade }]}>
//                 <View style={styles.iconBtn}>
//                   <Feather name="video" size={moderateScale(40)} color="white" />
//                   <Text style={styles.studentBtnTxt}>Video Lectures</Text>
//                 </View>
//               </LinearGradient>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={styles.studentBtnTouch}
//               onPress={() => props.navigation.navigate(routes.teacherRatingList)}>
//               <LinearGradient
//                 colors={brownShades}
//                 start={{ x: 0.5, y: 0 }}
//                 end={{ x: 0.5, y: 1 }}
//                 // locations={[0.1, 0.8]}
//                 style={[styles.studentBtn, { borderColor: brownShade }]}>
//                 <View style={styles.iconBtn}>
//                   <MaterialCommunityIcons
//                     name="card-account-details-star-outline"
//                     size={moderateScale(35)}
//                     color="white"
//                   />
//                   <Text style={styles.studentBtnTxt}>Teacher Rating</Text>
//                 </View>
//               </LinearGradient>
//             </TouchableOpacity>

//           </View> */}

//           {/* <View style={styles.firstRow}> */}
//           {/* <TouchableOpacity
//               style={styles.studentBtnTouch}
//               onPress={() => props.navigation.navigate(routes.transportRoutes)}>
//               <LinearGradient
//                 colors={brownShades}
//                 start={{ x: 0.5, y: 0 }}
//                 end={{ x: 0.5, y: 1 }}
//                 // locations={[0.1, 0.8]}
//                 style={[styles.studentBtn, { borderColor: brownShade }]}>
//                 <View style={styles.iconBtn}>
//                   <FontAwesome name="bus" size={moderateScale(35)} color="white" />
//                   <Text style={styles.studentBtnTxt}>Transport Routes</Text>
//                 </View>
//               </LinearGradient>
//             </TouchableOpacity> */}

//           {/* <TouchableOpacity
//             style={styles.studentBtnTouch}
//             onPress={() => props.navigation.navigate(routes.hostelRooms)}>
//             <LinearGradient
//               colors={brownShades}
//               start={{x: 0.5, y: 0}}
//               end={{x: 0.5, y: 1}}
//               // locations={[0.1, 0.8]}
//               style={[styles.studentBtn, {borderColor: brownShade}]}>
//               <View style={styles.iconBtn}>
//                 <FontAwesome
//                   name="building-o"
//                   size={moderateScale(35)}
//                   color="white"
//                 />
//                 <Text style={styles.studentBtnTxt}>Hostel Rooms</Text>
//               </View>
//             </LinearGradient>
//           </TouchableOpacity> */}
//           {/* </View> */}

//           {/* <View style={styles.firstRow}> */}
//           {/* <TouchableOpacity style={styles.studentBtnTouch}>
//                                 <LinearGradient
//                                     colors={['#14A861', '#14A861', '#056839']}
//                                     start={{ x: 0.1, y: 0.1 }}
//                                     end={{ x: 1.0, y: 1.1 }}
//                                     locations={[0.1, 0.5, 1]}
//                                     style={styles.studentBtn}>
//                                     <MaterialCommunityIcons name="monitor-edit" size={moderateScale(35)} color="white" />
//                                     <Text style={styles.studentBtnTxt}>Live Classes</Text>
//                                 </LinearGradient>
//                             </TouchableOpacity>
//           </View>

//              <TouchableOpacity style={styles.studentBtnTouch}>
//                                 <LinearGradient
//                                 colors={['#BD7EEA', '#BD7EEA', '#8E6FD2']}
//                                 start={{ x: 0.1, y: 0.1 }}
//                                 end={{ x: 1.0, y: 1.1 }}
//                                 locations={[0.1, 0.5, 1]}
//                                 style={styles.studentBtn}>
//                                 <Ionicons name="cloud-download-outline" size={moderateScale(35)} color="white" />
//                                 <Text style={styles.studentBtnTxt}>Download Center</Text>
//                                 </LinearGradient>
//                             </TouchableOpacity> */}
//           {/* </View> */}

//           <AlertModal
//             visible={showLogoutModal}
//             message="You are blocked by admin."
//             btnTitle="Log out"
//             onCrossPress={() => setShowLogoutModal(false)}
//             onPress={() => handleLogout()}
//           />

//           <Modal transparent={true} visible={showBirthday} animationType="fade">
//             <View style={styles.modalContainer}>
//               <View style={styles.modalContent}>
//                 <Image
//                   source={require("../../Assets/Animations/happyBirthday.gif")}
//                   style={styles.gif}
//                 />
//                 <Text style={styles.text}>🎉 Happy Birthday! 🎉</Text>

//                 <TouchableOpacity
//                   style={styles.button}
//                   onPress={() => setShowBirthday(false)}
//                 >
//                   <Text style={styles.buttonText}>Close</Text>
//                 </TouchableOpacity>
//               </View>
//             </View>
//           </Modal>
//         </ScrollView>
//       </View>
//     </ImageBackground>
//   );
// };

// export default ChildHome;

// const styles = StyleSheet.create({
//   header: {
//     // flexDirection: 'row',
//     alignItems: "center",
//     justifyContent: "space-between",
//     alignSelf: "center",
//     paddingHorizontal: scale(25),
//     marginBottom: verticalScale(10),
//   },
//   nameContainer: {
//     // flex: 1,
//     paddingRight: scale(10),
//     alignItems: "center",
//   },
//   arrow: {
//     marginTop: verticalScale(10),
//     // alignSelf: 'flex-start',
//     marginLeft: scale(25),
//     marginRight: scale(25),

//     marginBottom: 20,
//   },
//   headertextone: {
//     color: colors.black,
//     fontWeight: "700",
//     fontSize: moderateScale(24),
//     marginTop: verticalScale(20),
//   },
//   headertexttwo: {
//     fontSize: moderateScale(14),
//     fontWeight: "400",
//     color: colors.black,
//   },
//   feeBtnTxt: {
//     fontWeight: "400",
//     fontSize: moderateScale(14),
//     color: colors.white,
//   },
//   cardImg: {
//     height: moderateScale(120),
//     width: moderateScale(120),

//     // height: moderateScale(80),
//     // width: moderateScale(80),
//     borderRadius: Math.round(moderateScale(120)) / 2,
//     borderWidth: moderateScale(2),
//     borderColor: colors.secondry,
//     marginBottom: verticalScale(10),
//   },
//   mainViewAddition: {
//     marginTop: verticalScale(-50),
//     paddingTop: verticalScale(30),
//   },
//   firstRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-evenly",
//     marginBottom: verticalScale(20),
//   },
//   rowContainer: {
//     width: moderateScale(100),
//     height: moderateScale(50),
//     // backgroundColor: colors.white,
//     // borderRadius: moderateScale(Math.round(100 / 2)),
//     // borderWidth: moderateScale(1),
//     // borderColor: colors.primary,
//     // alignItems: 'center',
//     // justifyContent: 'center',
//   },
//   img: {
//     width: moderateScale(60),
//     height: moderateScale(60),
//     borderRadius: moderateScale(30),
//   },
//   rowContainerTxt: {
//     fontSize: moderateScale(26),
//     fontWeight: "bold",
//     color: colors.black,
//   },
//   rowContainerHeading: {
//     fontSize: moderateScale(12),
//     fontWeight: "400",
//     color: colors.gray,
//   },
//   studentBtnTouch: {
//     width: "28%",
//     height: verticalScale(75),
//     borderRadius: moderateScale(8),
//   },
//   studentBtn: {
//     width: "100%",
//     height: "100%",
//     justifyContent: "space-between",
//     paddingTop: verticalScale(10),
//     paddingBottom: verticalScale(15),

//     // paddingHorizontal: scale(10),
//     borderWidth: 1,
//     borderRadius: moderateScale(8),
//   },
//   studentBtnTxt: {
//     fontSize: moderateScale(12),
//     fontWeight: "500",
//     color: colors.black,
//     textAlign: "center",
//   },

//   iconFlex: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//   },

//   iconBtn: {
//     // paddingVertical: verticalScale(15),
//     // justifyContent: 'space-between',
//     // justifyContent: 'center',
//     alignItems: "center",
//     // flex: 1,
//     // paddingHorizontal: scale(10),
//   },

//   iconFourFlex: {
//     flexDirection: "row",
//     // alignItems: 'center',
//     alignSelf: "flex-end",
//   },

//   marginLeft: {
//     marginLeft: scale(20),
//   },

//   flexEnd: {
//     flex: 1,
//   },

//   modalContainer: {
//     flex: 1,
//     backgroundColor: "rgba(0,0,0,0.6)",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   modalContent: {
//     backgroundColor: "#fff",
//     padding: 20,
//     borderRadius: 20,
//     alignItems: "center",
//   },
//   gif: {
//     width: 250,
//     height: 200,
//     marginBottom: 20,
//     borderRadius: 10,
//   },
//   text: {
//     fontSize: 20,
//     fontWeight: "bold",
//     marginBottom: 20,
//   },
//   button: {
//     backgroundColor: "#ff4081",
//     padding: 10,
//     borderRadius: 10,
//   },
//   buttonText: {
//     color: "#fff",
//     fontSize: 16,
//   },
// });
