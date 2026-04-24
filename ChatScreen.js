// import React, { useState, useEffect } from "react";
// import {
//     View,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     FlatList,
//     StyleSheet,
//     KeyboardAvoidingView,
//     Platform,
//     Keyboard,
//     Image,
//     Modal,
//     Alert
// } from "react-native";
// import Icon from "react-native-vector-icons/Ionicons";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { launchCamera, launchImageLibrary } from "react-native-image-picker";
// import { getFirestore, doc, onSnapshot, collection, query, orderBy, where, addDoc, serverTimestamp } from '@react-native-firebase/firestore'


// export default function ChatScreen() {

//     const senderId = "user123";   // 👈 Replace with logged-in user id
//     const receiverId = "user456"; // 👈 Replace with chat partner id
//     const [messages, setMessages] = useState([]);
//     const [input, setInput] = useState("");
//     const [keyboardVisible, setKeyboardVisible] = useState(false);
//     const [deleteModalVisible, setDeleteModalVisible] = useState(false);
//     const [messageToDelete, setMessageToDelete] = useState(null);

//     const [selectedImage, setSelectedImage] = useState(null); // full-screen preview
//     const [modalVisible, setModalVisible] = useState(false);

//     const [pendingImages, setPendingImages] = useState([]); // images waiting to send

//     useEffect(() => {
//         const showSub = Keyboard.addListener("keyboardDidShow", () => setKeyboardVisible(true));
//         const hideSub = Keyboard.addListener("keyboardDidHide", () => setKeyboardVisible(false));
//         return () => {
//             showSub.remove();
//             hideSub.remove();
//         };
//     }, []);

//     const getCurrentTime = () => {
//         const now = new Date();
//         return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
//     };

//     const sendMessage = async () => {
//         if (input.trim().length === 0) return;

//         const now = new Date();
//         const newMessage = {
//             text: input,
//             senderId,
//             receiverId,
//             time: getCurrentTime(),
//             date: now,
//             createdAt: serverTimestamp(), // Firestore server time
//         };

//         try {
//             // save to Firestore
//             await addDoc(collection(getFirestore(), "messages"), newMessage);

//             // update local state (optional)
//             setMessages((prev) => [
//                 { ...newMessage, id: Date.now().toString() },
//                 ...prev,
//             ]);

//             setInput("");
//         } catch (error) {
//             console.error("Error sending message: ", error);
//         }
//     };

//     // const sendMessage = () => {
//     //     if (input.trim().length === 0 && pendingImages.length === 0) return;
//     //     const now = new Date();

//     //     let newMessages = [];

//     //     // if text exists, push as one message
//     //     if (input.trim().length > 0) {
//     //         newMessages.push({
//     //             id: Date.now().toString(),
//     //             text: input,
//     //             images: [],
//     //             sender: "me",
//     //             time: getCurrentTime(),
//     //             date: now,
//     //         });
//     //     }

//     //     // each image will be its own message
//     //     pendingImages.forEach((uri, idx) => {
//     //         newMessages.push({
//     //             id: (Date.now() + idx + 1).toString(),
//     //             text: "",
//     //             images: [uri], // 👈 single image per message
//     //             sender: "me",
//     //             time: getCurrentTime(),
//     //             date: now,
//     //         });
//     //     });

//     //     // update state (new messages at top)
//     //     setMessages((prev) => [...newMessages, ...prev]);

//     //     // reset input & pending
//     //     setInput("");
//     //     setPendingImages([]);
//     // };


//     const pickImage = () => {
//         launchImageLibrary({ mediaType: "photo", selectionLimit: 5 }, (response) => {
//             if (!response.didCancel && !response.errorCode && response.assets?.length > 0) {
//                 setPendingImages((prev) => [...prev, ...response.assets.map((a) => a.uri)]);
//             }
//         });
//     };

//     const takePhoto = () => {
//         launchCamera({ mediaType: "photo" }, (response) => {
//             if (!response.didCancel && !response.errorCode && response.assets?.length > 0) {
//                 setPendingImages((prev) => [...prev, response.assets[0].uri]);
//             }
//         });
//     };

//     const removePendingImage = (uri) => {
//         setPendingImages((prev) => prev.filter((img) => img !== uri));
//     };

//     // ✅ Same date formatting logic
//     const formatDate = (date) => {
//         const today = new Date();
//         const yesterday = new Date();
//         yesterday.setDate(today.getDate() - 1);
//         const d = new Date(date);

//         if (d.toDateString() === today.toDateString()) return "Today";
//         if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
//         return d.toLocaleDateString();
//     };

//     const prepareData = () => {
//         let data = [];
//         let lastDate = "";

//         [...messages].reverse().forEach((msg) => {
//             const msgDate = formatDate(msg.date);
//             if (msgDate !== lastDate) {
//                 data.push({ id: msgDate, type: "header", text: msgDate });
//                 lastDate = msgDate;
//             }
//             data.push({ ...msg, type: "message" });
//         });

//         return data.reverse();
//     };

//     const confirmDeleteMessage = () => {
//         if (messageToDelete) {
//             setMessages((prev) => prev.filter((msg) => msg.id !== messageToDelete.id));
//             setMessageToDelete(null);
//         }
//         setDeleteModalVisible(false);
//     };

//     const renderItem = ({ item }) => {
//         if (item.type === "header") {
//             return (
//                 <View style={styles.dateHeader}>
//                     <Text style={styles.dateHeaderText}>{item.text}</Text>
//                 </View>
//             );
//         }

//         return (
//             <TouchableOpacity
//                 onLongPress={() => {
//                     setMessageToDelete(item);
//                     setDeleteModalVisible(true);
//                 }}
//                 delayLongPress={500}
//                 activeOpacity={0.8}
//             >
//                 <View
//                     style={[
//                         styles.messageBubble,
//                         item.sender === "me" ? styles.myMessage : styles.otherMessage,
//                     ]}
//                 >
//                     {item.images?.length > 0 &&
//                         item.images.map((uri) => (
//                             <TouchableOpacity
//                                 key={uri}
//                                 onLongPress={() => {
//                                     setMessageToDelete(item);
//                                     setDeleteModalVisible(true);
//                                 }}
//                                 onPress={() => {
//                                     setSelectedImage(uri);
//                                     setModalVisible(true);
//                                 }}
//                             >
//                                 <Image source={{ uri }} style={styles.imageMessage} />
//                             </TouchableOpacity>
//                         ))}

//                     {item.text ? (
//                         <Text
//                             style={[
//                                 styles.messageText,
//                                 item.sender === "me" ? styles.myText : styles.otherText,
//                             ]}
//                         >
//                             {item.text}
//                         </Text>
//                     ) : null}

//                     <Text
//                         style={[
//                             styles.timeText,
//                             item.sender === "me" ? styles.myTime : styles.otherTime,
//                         ]}
//                     >
//                         {item.time}
//                     </Text>
//                 </View>
//             </TouchableOpacity>
//         );
//     };



//     return (
//         <SafeAreaView style={{ flex: 1, backgroundColor: "pink" }}>
//             <KeyboardAvoidingView
//                 style={{ flex: 1 }}
//                 behavior={Platform.OS === "ios" ? "padding" : "height"}
//                 keyboardVerticalOffset={Platform.OS === "ios" ? 90 : keyboardVisible ? 0 : -30}
//             >
//                 <View style={styles.container}>
//                     {/* Messages */}
//                     <FlatList
//                         data={prepareData()}
//                         keyExtractor={(item) => item.id + (item.time ?? "")}
//                         renderItem={renderItem}
//                         inverted
//                     />

//                     {/* Preview selected images before sending */}
//                     {pendingImages.length > 0 && (
//                         <View style={styles.previewContainer}>
//                             <FlatList
//                                 data={pendingImages}
//                                 horizontal
//                                 keyExtractor={(uri) => uri}
//                                 renderItem={({ item }) => (
//                                     <View style={styles.previewItem}>
//                                         <Image source={{ uri: item }} style={styles.previewImage} />
//                                         <TouchableOpacity
//                                             style={styles.previewClose}
//                                             onPress={() => removePendingImage(item)}
//                                         >
//                                             <Icon name="close" size={16} color="#fff" />
//                                         </TouchableOpacity>
//                                     </View>
//                                 )}
//                             />
//                         </View>
//                     )}

//                     {/* Input Bar */}
//                     <View style={styles.inputBar}>
//                         <TouchableOpacity onPress={pickImage} style={styles.iconButton}>
//                             <Icon name="image" size={24} color="#4e9bde" />
//                         </TouchableOpacity>
//                         <TouchableOpacity onPress={takePhoto} style={styles.iconButton}>
//                             <Icon name="camera" size={24} color="#4e9bde" />
//                         </TouchableOpacity>
//                         <TextInput
//                             style={styles.input}
//                             placeholder={pendingImages.length > 0 ? "Add a caption..." : "Type a message..."}
//                             value={input}
//                             onChangeText={setInput}
//                         />
//                         <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
//                             <Icon name="send" size={24} color="#4e9bde" />
//                         </TouchableOpacity>
//                     </View>
//                 </View>
//             </KeyboardAvoidingView>

//             {/* 🔎 Fullscreen image modal */}
//             <Modal visible={modalVisible} transparent={true} animationType="fade">
//                 <View style={styles.modalContainer}>
//                     {/* Close button */}
//                     <TouchableOpacity
//                         style={styles.closeButton}
//                         onPress={() => setModalVisible(false)}
//                     >
//                         <Icon name="close" size={30} color="#fff" />
//                     </TouchableOpacity>

//                     {/* Full image */}
//                     <Image
//                         source={{ uri: selectedImage }}
//                         style={styles.fullImage}
//                         resizeMode="contain"
//                     />
//                 </View>
//             </Modal>

//             <Modal
//                 visible={deleteModalVisible}
//                 transparent
//                 animationType="slide"
//                 onRequestClose={() => setDeleteModalVisible(false)}
//             >
//                 <View style={styles.deleteModalOverlay}>
//                     <View style={styles.deleteModalBox}>
//                         <Text style={styles.deleteModalTitle}>Delete Message</Text>
//                         <Text style={styles.deleteModalText}>Are you sure you want to delete this message?</Text>

//                         <View style={styles.deleteModalActions}>
//                             <TouchableOpacity
//                                 style={[styles.deleteButton, { backgroundColor: "#e74c3c" }]}
//                                 onPress={confirmDeleteMessage}
//                             >
//                                 <Text style={styles.deleteButtonText}>Delete</Text>
//                             </TouchableOpacity>

//                             <TouchableOpacity
//                                 style={[styles.deleteButton, { backgroundColor: "#95a5a6" }]}
//                                 onPress={() => setDeleteModalVisible(false)}
//                             >
//                                 <Text style={styles.deleteButtonText}>Cancel</Text>
//                             </TouchableOpacity>
//                         </View>
//                     </View>
//                 </View>
//             </Modal>
//         </SafeAreaView>
//     );
// }

// const styles = StyleSheet.create({
//     container: { flex: 1, backgroundColor: "#fff", padding: 10 },
//     messageBubble: {
//         padding: 8,
//         borderRadius: 16,
//         marginVertical: 4,
//         maxWidth: "70%",
//     },
//     myMessage: { alignSelf: "flex-end", backgroundColor: "#4e9bde" },
//     otherMessage: { alignSelf: "flex-start", backgroundColor: "#e5e5ea" },
//     messageText: { fontSize: 16 },
//     myText: { color: "#fff" },
//     otherText: { color: "#000" },
//     imageMessage: { width: 200, height: 200, borderRadius: 12, marginBottom: 5 },
//     timeText: { fontSize: 12, marginTop: 4 },
//     myTime: { color: "#e0e0e0", alignSelf: "flex-end" },
//     otherTime: { color: "#555", alignSelf: "flex-start" },

//     inputBar: {
//         flexDirection: "row",
//         alignItems: "center",
//         padding: 8,
//         borderTopWidth: 1,
//         borderColor: "#ddd",
//     },
//     input: {
//         flex: 1,
//         backgroundColor: "#f2f2f2",
//         borderRadius: 20,
//         paddingHorizontal: 12,
//         paddingVertical: 8,
//         fontSize: 16,
//     },
//     sendButton: { marginLeft: 8 },
//     iconButton: { marginRight: 8 },

//     dateHeader: {
//         alignSelf: "center",
//         backgroundColor: "#d9d9d9",
//         borderRadius: 12,
//         paddingVertical: 4,
//         paddingHorizontal: 12,
//         marginVertical: 8,
//     },
//     dateHeaderText: { fontSize: 14, color: "#333" },

//     // Preview section
//     previewContainer: {
//         flexDirection: "row",
//         paddingVertical: 6,
//         borderTopWidth: 1,
//         borderColor: "#ddd",
//     },
//     previewItem: {
//         marginRight: 8,
//         position: "relative",
//     },
//     previewImage: {
//         width: 80,
//         height: 80,
//         borderRadius: 8,
//     },
//     previewClose: {
//         position: "absolute",
//         top: 4,
//         right: 4,
//         backgroundColor: "rgba(0,0,0,0.6)",
//         borderRadius: 10,
//         padding: 2,
//     },

//     // Modal
//     modalContainer: {
//         flex: 1,
//         backgroundColor: "rgba(0,0,0,0.9)",
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     fullImage: { width: "100%", height: "80%" },
//     closeButton: {
//         position: "absolute",
//         top: 40,
//         right: 20,
//         zIndex: 2,
//         backgroundColor: "rgba(0,0,0,0.6)",
//         borderRadius: 20,
//         padding: 5,
//     },
//     deleteModalOverlay: {
//         flex: 1,
//         justifyContent: "flex-end",
//         backgroundColor: "rgba(0,0,0,0.5)",
//     },
//     deleteModalBox: {
//         backgroundColor: "#fff",
//         padding: 20,
//         borderTopLeftRadius: 20,
//         borderTopRightRadius: 20,
//     },
//     deleteModalTitle: {
//         fontSize: 18,
//         fontWeight: "bold",
//         marginBottom: 10,
//         textAlign: "center",
//     },
//     deleteModalText: {
//         fontSize: 15,
//         textAlign: "center",
//         marginBottom: 20,
//         color: "#333",
//     },
//     deleteModalActions: {
//         flexDirection: "row",
//         justifyContent: "space-around",
//     },
//     deleteButton: {
//         paddingVertical: 10,
//         paddingHorizontal: 20,
//         borderRadius: 10,
//     },
//     deleteButtonText: {
//         color: "#fff",
//         fontWeight: "bold",
//         fontSize: 16,
//     },
// });


import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    Keyboard,
    Image,
    Modal,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { SafeAreaView } from "react-native-safe-area-context";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import { getFirestore, doc, onSnapshot, collection, setDoc, query, orderBy, where, addDoc, serverTimestamp, deleteDoc, updateDoc } from '@react-native-firebase/firestore'



export default function ChatScreen() {
    const senderId = "user456"; // logged-in user
    const receiverId = "user123"; // chat partner
    const chatId = [senderId, receiverId].sort().join("_"); // unique & consistent

    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [editingMessage, setEditingMessage] = useState(null);
    const [keyboardVisible, setKeyboardVisible] = useState(false);
    const [deleteModalVisible, setDeleteModalVisible] = useState(false);
    const [messageToDelete, setMessageToDelete] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [pendingImages, setPendingImages] = useState([]);

    // ✅ Keyboard events
    useEffect(() => {
        const showSub = Keyboard.addListener("keyboardDidShow", () =>
            setKeyboardVisible(true)
        );
        const hideSub = Keyboard.addListener("keyboardDidHide", () =>
            setKeyboardVisible(false)
        );
        return () => {
            showSub.remove();
            hideSub.remove();
        };
    }, []);

    // ✅ Listen to Firestore messages
    useEffect(() => {
        const q = query(
            collection(getFirestore(), "chats", chatId, "messages"),
            orderBy("createdAt", "desc")
        );

        const unsub = onSnapshot(q, (snapshot) => {
            const msgs = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            setMessages(msgs);
        });

        return () => unsub();
    }, []);

    const getCurrentTime = () => {
        const now = new Date();
        return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    };

    // ✅ Send message
    const sendMessage = async () => {
        if (input.trim().length === 0 && pendingImages.length === 0) return;

        try {
            if (editingMessage) {
                // ✅ Update existing message
                await updateDoc(
                    doc(getFirestore(), "chats", chatId, "messages", editingMessage.id),
                    {
                        text: input,
                        edited: true, // 👈 mark as edited
                    }
                );
                setEditingMessage(null);
            } else {
                // ✅ New message
                const now = new Date();
                const newMessage = {
                    text: input,
                    senderId,
                    receiverId,
                    createdAt: serverTimestamp(),
                    localCreatedAt: now.toISOString(),
                    time: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                };
                await addDoc(
                    collection(getFirestore(), "chats", chatId, "messages"),
                    newMessage
                );
                await setDoc(
                    doc(getFirestore(), "chats", chatId),
                    {
                        lastMessage: input,
                        lastSenderId: senderId,
                        lastReceiverId: receiverId,
                        updatedAt: serverTimestamp(),
                    },
                    { merge: true }
                );
            }

            setInput("");
        } catch (error) {
            console.error("Error sending message: ", error);
        }
    };



    // ✅ Pick images
    const pickImage = () => {
        launchImageLibrary({ mediaType: "photo", selectionLimit: 5 }, (response) => {
            if (
                !response.didCancel &&
                !response.errorCode &&
                response.assets?.length > 0
            ) {
                setPendingImages((prev) => [
                    ...prev,
                    ...response.assets.map((a) => a.uri),
                ]);
            }
        });
    };

    // ✅ Take photo
    const takePhoto = () => {
        launchCamera({ mediaType: "photo" }, (response) => {
            if (
                !response.didCancel &&
                !response.errorCode &&
                response.assets?.length > 0
            ) {
                setPendingImages((prev) => [...prev, response.assets[0].uri]);
            }
        });
    };

    const removePendingImage = (uri) => {
        setPendingImages((prev) => prev.filter((img) => img !== uri));
    };

    // ✅ Format dates




    const confirmDeleteMessage = async () => {
        if (messageToDelete) {
            try {

                await deleteDoc(doc(getFirestore(), "chats", chatId, "messages", messageToDelete.id));

                setMessageToDelete(null);
            } catch (error) {
                console.error("Error deleting message: ", error);
            }
        }
        setDeleteModalVisible(false);
    };
    const renderItem = ({ item }) => {
        return (
            <TouchableOpacity
                onLongPress={() => {
                    setMessageToDelete(item);
                    setDeleteModalVisible(true);
                }}
                delayLongPress={500}
                activeOpacity={0.8}
            >
                <View
                    style={[
                        styles.messageBubble,
                        item.senderId === senderId ? styles.myMessage : styles.otherMessage,
                    ]}
                >
                    {item.text ? (
                        <Text
                            style={[
                                styles.messageText,
                                item.senderId === senderId ? styles.myText : styles.otherText,
                            ]}
                        >
                            {item.text}
                            {/* {item.edited ? "(edited)" : ""} */}
                        </Text>
                    ) : null}

                    <Text
                        style={[
                            styles.timeText,
                            item.senderId === senderId ? styles.myTime : styles.otherTime,
                        ]}
                    >
                        {item.createdAt?.toDate
                            ? item.createdAt.toDate().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                            : item.localCreatedAt
                                ? new Date(item.localCreatedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                                : ""}
                    </Text>

                </View>
            </TouchableOpacity>
        );
    };


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "pink" }}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={Platform.OS === "ios" ? 90 : keyboardVisible ? 0 : -30}
            >
                <View style={styles.container}>
                    {/* Messages */}
                    <FlatList
                        data={messages}  // ✅ use messages directly
                        keyExtractor={(item) => item.id || item.createdAt?.toMillis?.() || Math.random().toString()}
                        renderItem={renderItem}
                        inverted
                    />

                    {/* Preview selected images before sending */}
                    {pendingImages.length > 0 && (
                        <View style={styles.previewContainer}>
                            <FlatList
                                data={pendingImages}
                                horizontal
                                keyExtractor={(uri) => uri}
                                renderItem={({ item }) => (
                                    <View style={styles.previewItem}>
                                        <Image source={{ uri: item }} style={styles.previewImage} />
                                        <TouchableOpacity
                                            style={styles.previewClose}
                                            onPress={() => removePendingImage(item)}
                                        >
                                            <Icon name="close" size={16} color="#fff" />
                                        </TouchableOpacity>
                                    </View>
                                )}
                            />
                        </View>
                    )}

                    {/* Input Bar */}
                    <View style={styles.inputBar}>
                        <TouchableOpacity onPress={pickImage} style={styles.iconButton}>
                            <Icon name="image" size={24} color="#4e9bde" />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={takePhoto} style={styles.iconButton}>
                            <Icon name="camera" size={24} color="#4e9bde" />
                        </TouchableOpacity>
                        <TextInput
                            style={styles.input}
                            placeholder={
                                pendingImages.length > 0 ? "Add a caption..." : "Type a message..."
                            }
                            value={input}
                            onChangeText={setInput}
                        />
                        <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
                            <Icon name="send" size={24} color="#4e9bde" />
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>

            {/* 🔎 Fullscreen image modal */}
            <Modal visible={modalVisible} transparent={true} animationType="fade">
                <View style={styles.modalContainer}>
                    <TouchableOpacity
                        style={styles.closeButton}
                        onPress={() => setModalVisible(false)}
                    >
                        <Icon name="close" size={30} color="#fff" />
                    </TouchableOpacity>
                    <Image
                        source={{ uri: selectedImage }}
                        style={styles.fullImage}
                        resizeMode="contain"
                    />
                </View>
            </Modal>

            <Modal
                visible={deleteModalVisible}
                transparent
                animationType="slide"
                onRequestClose={() => setDeleteModalVisible(false)}
            >
                <View style={styles.deleteModalOverlay}>
                    <View style={styles.deleteModalBox}>
                        <Text style={styles.deleteModalTitle}>Delete Message</Text>
                        <Text style={styles.deleteModalText}>
                            Are you sure you want to delete this message?
                        </Text>

                        <View style={styles.deleteModalActions}>
                            <TouchableOpacity
                                style={[styles.deleteButton, { backgroundColor: "#3498db" }]}
                                onPress={() => {
                                    setInput(messageToDelete.text);  // pre-fill input
                                    setEditingMessage(messageToDelete);
                                    setDeleteModalVisible(false);
                                }}
                            >
                                <Text style={styles.deleteButtonText}>Edit</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.deleteButton, { backgroundColor: "#e74c3c" }]}
                                onPress={confirmDeleteMessage}
                            >
                                <Text style={styles.deleteButtonText}>Delete</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.deleteButton, { backgroundColor: "#95a5a6" }]}
                                onPress={() => setDeleteModalVisible(false)}
                            >
                                <Text style={styles.deleteButtonText}>Cancel</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff", padding: 10 },
    messageBubble: {
        padding: 8,
        borderRadius: 16,
        marginVertical: 4,
        maxWidth: "70%",
    },
    myMessage: { alignSelf: "flex-end", backgroundColor: "#4e9bde" },
    otherMessage: { alignSelf: "flex-start", backgroundColor: "#e5e5ea" },
    messageText: { fontSize: 16 },
    myText: { color: "#fff" },
    otherText: { color: "#000" },
    imageMessage: { width: 200, height: 200, borderRadius: 12, marginBottom: 5 },
    timeText: { fontSize: 12, marginTop: 4 },
    myTime: { color: "#e0e0e0", alignSelf: "flex-end" },
    otherTime: { color: "#555", alignSelf: "flex-start" },
    inputBar: {
        flexDirection: "row",
        alignItems: "center",
        padding: 8,
        borderTopWidth: 1,
        borderColor: "#ddd",
    },
    input: {
        flex: 1,
        backgroundColor: "#f2f2f2",
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 8,
        fontSize: 16,
    },
    sendButton: { marginLeft: 8 },
    iconButton: { marginRight: 8 },
    dateHeader: {
        alignSelf: "center",
        backgroundColor: "#d9d9d9",
        borderRadius: 12,
        paddingVertical: 4,
        paddingHorizontal: 12,
        marginVertical: 8,
    },
    dateHeaderText: { fontSize: 14, color: "#333" },
    previewContainer: {
        flexDirection: "row",
        paddingVertical: 6,
        borderTopWidth: 1,
        borderColor: "#ddd",
    },
    previewItem: {
        marginRight: 8,
        position: "relative",
    },
    previewImage: {
        width: 80,
        height: 80,
        borderRadius: 8,
    },
    previewClose: {
        position: "absolute",
        top: 4,
        right: 4,
        backgroundColor: "rgba(0,0,0,0.6)",
        borderRadius: 10,
        padding: 2,
    },
    modalContainer: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.9)",
        justifyContent: "center",
        alignItems: "center",
    },
    fullImage: { width: "100%", height: "80%" },
    closeButton: {
        position: "absolute",
        top: 40,
        right: 20,
        zIndex: 2,
        backgroundColor: "rgba(0,0,0,0.6)",
        borderRadius: 20,
        padding: 5,
    },
    deleteModalOverlay: {
        flex: 1,
        justifyContent: "flex-end",
        backgroundColor: "rgba(0,0,0,0.5)",
    },
    deleteModalBox: {
        backgroundColor: "#fff",
        padding: 20,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    deleteModalTitle: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 10,
        textAlign: "center",
    },
    deleteModalText: {
        fontSize: 15,
        textAlign: "center",
        marginBottom: 20,
        color: "#333",
    },
    deleteModalActions: {
        flexDirection: "row",
        justifyContent: "space-around",
    },
    deleteButton: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 10,
    },
    deleteButtonText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 16,
    },

});

