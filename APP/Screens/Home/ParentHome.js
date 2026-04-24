import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  StatusBar,
  Modal,
  ImageBackground,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import Images from '../../Utils/Image';
import LinearGradient from 'react-native-linear-gradient';
import colors, {randomColors} from '../../Utils/Colors';
import {useSelector, useDispatch} from 'react-redux';
import {routes} from '../../Utils/Routes';
import moment from 'moment';
import {scale, verticalScale, moderateScale} from 'react-native-size-matters';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {ConstantStyles} from '../../Utils/ConstantStyles';
import {setChildData, setParentData} from '../../redux/actions/authActions';
import {Image} from 'react-native-elements';
import {api, homePageUrl} from '../../Utils/Api';
import AlertModal from '../../Component/AlertModal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {StackActions, useFocusEffect} from '@react-navigation/native';
import useCheckStatus, {useCheckUserStatus} from '../../Hooks/StatusCheckHook';
import RoundButton from '../../Component/RoundButton';
import NotificationIcon from '../../Component/Count';
import QueryHandler from '../../Services/Queries/QueryHandler';
import {showWarning} from '../../Utils/HelperFunctions';
import {useUpdateFcmToken} from '../../Hooks/FcmTokenUpdate';

const ParentHome = props => {
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();

  const [showAlertModal, setShowAlertModal] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [notificationCount, setNotificationCount] = useState(0);
  const [noticeBoardCount, setNoticeBoardCount] = useState(0);

  const parentData = useSelector(state => state.auth.parentData);

  const handleLogout = async () => {
    setShowAlertModal(false);
    dispatch(setParentData(null));
    dispatch(setChildData(null));
    props.navigation.dispatch(StackActions.replace(routes.login));
    await AsyncStorage.clear();
  };

  useCheckUserStatus(
    parentData?.id,
    parentData?.role,
    setShowLogoutModal,
    handleLogout,
  );
  console.log('Parent Data', parentData);

  const onError = err => {
    console.log('onError ==>', err);
    showWarning('Something went wrong. Please try again');
  };

  const {
    data: notification,
    isLoading,
    loading,
    refetch,
    s,
  } = QueryHandler({
    key: `${api.getNotifications}-${'parent'}`,
    url: api.getNotifications,
    data: {
      type: 'parent',
      brc_id: parentData?.brc_id,
      session_id: parentData?.session_id,
      student_sibling_id: parentData?.student_sibling_id,
    },
    whenError: onError,
  });

  const {
    data: noticeboard,
    isLoading: isLoad,
    loading: load,
    refetch: isReFetch,
  } = QueryHandler({
    key: `${api.getNoticeboard}-${'parents'}`,
    url: api.getNoticeboard,
    data: {
      type: 'parent',
      brc_id: parentData?.brc_id,
      session_id: parentData?.session_id,
      student_sibling_id: parentData?.student_sibling_id,
    },
    whenError: onError,
  });

  useFocusEffect(
    useCallback(() => {
      refetch();
      isReFetch();
    }, [refetch, isReFetch]),
  );

  useEffect(() => {
    if (notification?.data && notification.data.length > 0) {
      // Count all items where read_id === "xxx"
      const count = notification.data.filter(
        item => item.read_id === 'xxx',
      ).length;
      setNotificationCount(count);
    } else {
      setNotificationCount(0);
    }

    if (noticeboard?.data && noticeboard.data.length > 0) {
      // Count all items where read_id === "xxx"
      const count = noticeboard.data.filter(
        item => item.read_id === 'xxx',
      ).length;
      setNoticeBoardCount(count);
    } else {
      setNoticeBoardCount(0);
    }
  }, [notification, noticeboard]);

  useUpdateFcmToken(parentData?.student_sibling_id, 'parent');

  return (
    <ImageBackground
      source={Images.Background}
      style={{
        flex: 1,
        paddingTop: insets.top,
      }}
      resizeMode="cover">
      <StatusBar
        animated={true}
        backgroundColor={colors.transparent}
        translucent={true}
        barStyle={'dark-content'}
      />

      <View style={{flex: 0.25}}>
        <View style={{paddingHorizontal: scale(25)}}>
          <View style={styles.firstContainer}>
            <TouchableOpacity
              onPress={() => setShowAlertModal(true)}
              style={styles.arrow}>
              <MaterialCommunityIcons
                name="logout"
                color={colors.black}
                size={moderateScale(25)}
                style={{transform: [{scaleX: -1}]}}
              />
            </TouchableOpacity>

            <View style={styles.secondContainer}>
              {/* <RoundButton
                customStyle={styles.marginLeft}
                icon={
                  <Ionicons
                    name={'chatbox-ellipses-outline'}
                    size={moderateScale(20)}
                    color="white"
                  />
                }
                onPress={() => props.navigation.navigate(routes.chatList, { roleType: "parent" })}
              /> */}

              {/* <RoundButton
                customStyle={styles.marginLeft}
                icon={
                  <MaterialCommunityIcons
                    name="card-account-details-star-outline"
                    size={moderateScale(18)}
                    color="white"
                  />
                }
                onPress={() => props.navigation.navigate(routes.noticeBoard, { roleType: "parent" })}
              /> */}

              {/* <RoundButton
                customStyle={styles.marginLeft}
                icon={
                  <FontAwesome5
                    name={'birthday-cake'}
                    size={moderateScale(18)}
                    color="white"
                  />
                }
                onPress={() => props.navigation.navigate(routes.birthday, { roleType: "parent" })}
              /> */}
              {/* <RoundButton
                customStyle={styles.marginLeft}
                icon={
                  <Ionicons
                    name={'notifications-outline'}
                    size={moderateScale(20)}
                    color="white"
                  />
                }
                onPress={() => props.navigation.navigate(routes.notificions, { roleType: "parent" })}
              /> */}

              {/* <NotificationIcon
                count={0}
                onPress={() => props.navigation.navigate(routes.chatList, { roleType: "parent" })}
                icon={
                  <Ionicons
                    name={'chatbox-ellipses-outline'}
                    size={moderateScale(20)}
                    color="white"
                  />
                }
              /> */}
              <NotificationIcon
                count={noticeBoardCount}
                onPress={() =>
                  props.navigation.navigate(routes.noticeBoard, {
                    roleType: 'parent',
                  })
                }
                icon={
                  <MaterialCommunityIcons
                    name="card-account-details-star-outline"
                    size={moderateScale(18)}
                    color="white"
                  />
                }
              />

              <NotificationIcon
                count={0}
                onPress={() =>
                  props.navigation.navigate(routes.birthday, {
                    roleType: 'parent',
                  })
                }
                icon={
                  <FontAwesome5
                    name={'birthday-cake'}
                    size={moderateScale(18)}
                    color="white"
                  />
                }
              />
              <NotificationIcon
                count={notificationCount}
                onPress={() =>
                  props.navigation.navigate(routes.notificions, {
                    roleType: 'parent',
                  })
                }
                icon={
                  <Ionicons
                    name={'notifications-outline'}
                    size={moderateScale(20)}
                    color="white"
                  />
                }
              />
              {/* <TouchableOpacity
                                    onPress={() => props.navigation.navigate(routes.birthday)}
                                >
                                    <FontAwesome name='birthday-cake' color={colors.white} size={moderateScale(15)} />
                                </TouchableOpacity> */}
              <View />

              {/* <Image
                source={{ uri: homePageUrl + parentData?.image }}
                resizeMode="contain"
                style={styles.profileImg}
                PlaceholderContent={
                  <Image
                    source={
                      parentData?.gender === 'Male'
                        ? Images.MaleAvatar
                        : Images.FemaleAvatar
                    }
                    style={styles.profileImg}
                  />
                }
              /> */}
            </View>
          </View>

          <View style={styles.headerWrap}>
            <Text style={styles.headertextone} numberOfLines={1}>
              {parentData?.father_name}
            </Text>

            <View style={{flexDirection: 'row'}}>
              {/* <Text style={styles.headertexttwo}>Sibling Code: </Text> */}
              <Text style={styles.headertexttwo} numberOfLines={1}>
                {parentData?.student_sibling_id}
              </Text>
            </View>
            <View style={{flexDirection: 'row'}}>
              {/* <Text style={styles.headertexttwo}>Sibling CNIC: </Text> */}
              <Text style={styles.headertexttwo} numberOfLines={1}>
                {parentData?.father_cnic}
              </Text>
            </View>

            <View style={{flexDirection: 'row'}}>
              {/* <Text style={styles.headertexttwo}>Sibling Phone: </Text> */}
              <Text style={styles.headertexttwo} numberOfLines={1}>
                {parentData?.father_phone}
              </Text>
            </View>
          </View>
        </View>
      </View>
      <View style={[ConstantStyles.mainView, {flex: 0.75}]}>
        <FlatList
          data={parentData?.parent_childs}
          keyExtractor={(item, index) => index.toString()}
          style={styles.flatStyle}
          contentContainerStyle={{paddingBottom: verticalScale(10)}}
          renderItem={({item, index}) => (
            <TouchableOpacity
              onPress={() => {
                dispatch(setChildData(item));
                props.navigation.navigate(routes.BottomTabsChild);
              }}
              activeOpacity={1}>
              <View style={styles.imageContainer}>
                <Image
                  source={{uri: homePageUrl + item.image,cache: 'reload'}}
                  resizeMode="cover"
                  // style={[styles.img, {borderColor: '#94b0d9'}]}

                  style={[styles.img, {borderColor: colors.orange}]}
                  PlaceholderContent={
                    <Image
                      source={
                        item?.gender === 'Male'
                          ? Images.MaleAvatar
                          : Images.FemaleAvatar
                      }
                      // style={[styles.img, {borderColor: '#94b0d9'}]}
                      style={[styles.img, {borderColor: colors.secondry}]}
                    />
                  }
                />
              </View>
              <LinearGradient
                // colors={['#c6eafa', colors.white]}
               colors={[colors.darkOrange, colors.lightOrange, '#FFF1E3']}
                // colors={[colors.secondry, colors.white]}
                start={{x: 0.5, y: 0}}
                end={{x: 0.5, y: 1}}
                // locations={[0.1, 0.6]}
                style={styles.MainCard}>
                <View style={styles.iconBtn}>
                  <View style={styles.studentNameContainer}>
                    <Text style={styles.studentName}>{item.name}</Text>
                    <View style={styles.detailContainer}>
                      <View style={styles.detailCard}>
                        <Text style={styles.keys}>Class</Text>

                        <Text style={styles.value}>{item.class}</Text>
                      </View>

                      <View style={styles.detailCard}>
                        <Text style={styles.keys}>Section</Text>

                        <Text style={styles.value}>{item?.section}</Text>
                      </View>

                      <View style={styles.detailCard}>
                        <Text style={styles.keys}>Date of birth</Text>

                        <Text style={styles.value}>
                          {moment(item.dob).format('DD-MMM-YYYY')}
                        </Text>
                      </View>

                      {/* <View style={styles.detailCard}>
                        <Text style={styles.keys}>Monthly fee</Text>

                        <Text style={styles.value}>{item.monthlyfees}</Text>
                      </View> */}

                      <View style={styles.detailCard}>
                        <Text style={styles.keys}>Admission no:</Text>

                        <Text style={styles.value}>{item.admission_no}</Text>
                      </View>
                    </View>
                  </View>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          )}
        />
      </View>

      <AlertModal
        visible={showAlertModal}
        message="Are you sure? You want to log out?"
        btnTitle="Log out"
        onCrossPress={() => setShowAlertModal(false)}
        onPress={() => handleLogout()}
      />

      <AlertModal
        visible={showLogoutModal}
        message="You are blocked by admin."
        btnTitle="Log out"
        onCrossPress={() => setShowLogoutModal(false)}
        onPress={() => handleLogout()}
      />
    </ImageBackground>
  );
};
export default ParentHome;

const styles = StyleSheet.create({
  firstContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: verticalScale(10),
  },
  secondContainer: {
    // width: '30%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  marginLeft: {
    marginLeft: scale(20),
  },

  arrow: {
    marginTop: verticalScale(5),
    alignSelf: 'flex-start',
  },

  headerWrap: {
    alignItems: 'center',
  },
  headertextone: {
    color: colors.black,
    fontWeight: '700',
    fontSize: moderateScale(24),
    marginTop: verticalScale(15),
  },
  profileImg: {
    height: moderateScale(46),
    width: moderateScale(46),
    borderRadius: Math.round(moderateScale(46)) / 2,
    borderWidth: moderateScale(2),
    borderColor: colors.secondry,
  },
  headertexttwo: {
    fontSize: moderateScale(14),
    fontWeight: '400',
    color: colors.black,
  },
  img: {
    width: moderateScale(80),
    height: moderateScale(80),
    borderRadius: Math.round(moderateScale(80)) / 2,
    borderWidth: moderateScale(2),
  },
  MainCard: {
    width: '90%',
    alignSelf: 'center',
    borderWidth: 1,
    // borderColor: '#94b0d9',
    borderColor: '#f1c45c',
    borderRadius: moderateScale(20),
    // padding: verticalScale(10),
  },
  iconBtn: {
    padding: verticalScale(10),
  },

  flatStyle: {
    flex: 1,
    paddingTop: verticalScale(-30),
  },
  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: scale(10),
    top: verticalScale(40),
    marginTop: verticalScale(-20),
    zIndex: 1,
  },
  studentNameContainer: {
    alignItems: 'center',
    marginTop: verticalScale(40),
  },
  studentName: {
    fontSize: moderateScale(22),
    fontWeight: 'bold',
    color: colors.black,
  },
  detailContainer: {
    marginTop: verticalScale(10),
    borderRadius: moderateScale(8),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(4),
    // margin: verticalScale(10),
    // backgroundColor: '#c6eafa',
    backgroundColor: colors.lightOrange,
  },
  detailCard: {
    flexDirection: 'row',
  },
  keys: {
    width: '40%',
    fontSize: moderateScale(12),
    fontWeight: '400',
    color: colors.black,
  },
  value: {
    width: '60%',
    fontSize: moderateScale(12),
    fontWeight: '400',
    color: colors.black,
  },
});

// import React, { useState, useEffect, useCallback } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
//   StyleSheet,
//   KeyboardAvoidingView,
//   Platform,
//   Keyboard,
// } from "react-native";
// import {
//   getFirestore,
//   collection,
//   addDoc,
//   query,
//   orderBy,
//   onSnapshot,
//   serverTimestamp,
// } from "@react-native-firebase/firestore";
// import { SafeAreaView } from "react-native-safe-area-context";

// export default function ChatScreen() {
//   const senderId = "qwres";
//   const receiverId = "adfda";
//   const db = getFirestore();

//   const [messages, setMessages] = useState([]);
//   const [text, setText] = useState("");
//   const [keyboardHeight, setKeyboardHeight] = useState(0);

//   const chatId =
//     senderId < receiverId
//       ? `${senderId}_${receiverId}`
//       : `${receiverId}_${senderId}`;

//   useEffect(() => {
//     const q = query(
//       collection(db, "chats", chatId, "messages"),
//       orderBy("createdAt", "desc")
//     );

//     const unsubscribe = onSnapshot(q, (snapshot) => {
//       const msgs = snapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//         createdAt: doc.data().createdAt?.toDate(),
//       }));
//       setMessages(msgs);
//     });

//     return () => unsubscribe();
//   }, []);

//   const sendMessage = async () => {
//     if (text.trim().length === 0) return;

//     await addDoc(collection(db, "chats", chatId, "messages"), {
//       text,
//       createdAt: serverTimestamp(),
//       senderId,
//       receiverId,
//     });

//     setText("");
//   };

//   const renderItem = ({ item }) => {
//     const isSender = item.senderId === senderId;
//     return (
//       <View
//         style={[
//           styles.message,
//           isSender ? styles.sender : styles.receiver,
//         ]}
//       >
//         <Text style={styles.msgText}>{item.text}</Text>
//       </View>
//     );
//   };

//   const handleKeyboardDidShow = (e) => {
//     setKeyboardHeight(e.endCoordinates.height);
//   };

//   const handleKeyboardDidHide = () => {
//     setKeyboardHeight(0);
//   };

//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor: 'red' }}>
//       <KeyboardAvoidingView
//         style={{ flex: 1 }}
//         behavior={Platform.OS === "ios" ? "padding" : "height"}
//         keyboardVerticalOffset={Platform.OS === "android" ? -40 : 80} // Adjust this dynamically for Android
//       >
//         <View style={styles.container}>
//           <Text>ali</Text>
//           <Text>ali</Text>
//           <Text>ali</Text>
//           <Text>ali</Text>

//           <FlatList
//             data={messages}
//             renderItem={renderItem}
//             keyExtractor={(item) => item.id}
//             inverted
//           />

//           <View style={styles.inputContainer}>
//             <TextInput
//               style={styles.input}
//               placeholder="Type a message..."
//               value={text}
//               onChangeText={setText}
//             />
//             <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
//               <Text style={styles.sendText}>Send</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </KeyboardAvoidingView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#fff", paddingBottom: 10 },
//   message: {
//     margin: 8,
//     padding: 10,
//     borderRadius: 10,
//     maxWidth: "70%",
//   },
//   sender: {
//     backgroundColor: "#DCF8C6",
//     alignSelf: "flex-end",
//   },
//   receiver: {
//     backgroundColor: "#E5E5EA",
//     alignSelf: "flex-start",
//   },
//   msgText: { fontSize: 16 },
//   inputContainer: {
//     flexDirection: "row",
//     padding: 8,
//     borderTopWidth: 1,
//     borderColor: "#ddd",
//     backgroundColor: "#fff",
//   },
//   input: {
//     flex: 1,
//     borderWidth: 1,
//     borderColor: "#ddd",
//     borderRadius: 20,
//     paddingHorizontal: 12,
//   },
//   sendBtn: {
//     marginLeft: 8,
//     backgroundColor: "#007AFF",
//     borderRadius: 20,
//     paddingVertical: 10,
//     paddingHorizontal: 16,
//   },
//   sendText: { color: "#fff", fontWeight: "bold" },
// });
