import { LogBox, Text } from "react-native";
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import RootNavigator from "./APP/Navigation/RootNavigator";
import { Provider } from "react-redux";
import Store from "./APP/redux/store";
import FlashMessage from "react-native-flash-message";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { setupNotificationListener } from "./APP/Utils/notificationHandler";
import "react-native-get-random-values";
import BootSplash from "react-native-bootsplash";
import ChatScreen from "./ChatScreen";
import { SafeAreaProvider } from "react-native-safe-area-context";
import "react-native-url-polyfill/auto";
import AppVersion from "./APP/AppVersion/AppVersion";

const queryClient = new QueryClient();

export default function App() {
  useEffect(() => {
    const init = async () => {
      // …do multiple sync or async tasks
    };

    init().finally(async () => {
      await BootSplash.hide({ fade: true });
      console.log("BootSplash has been hidden successfully");
    });
  }, []);

  useEffect(() => {
    const unsubscribe = setupNotificationListener();
    return () => {
      unsubscribe();
    };
  }, []);

  LogBox.ignoreAllLogs();

  return (
    <SafeAreaProvider>
      <Provider store={Store}>
        <QueryClientProvider client={queryClient}>
          <NavigationContainer>
            <RootNavigator />
            {/* <ChatScreen /> */}
            <AppVersion />
            <FlashMessage position="top" />
          </NavigationContainer>
        </QueryClientProvider>
      </Provider>
    </SafeAreaProvider>
  );
}

// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   Button,
//   ScrollView,
//   StyleSheet,
// } from "react-native";
// import axios from "axios";

// const GEMINI_API_KEY = "AIzaSyBS2X5ho9tk-AiHMXK67_KcVenmY7aasHE"; // ⚠️ Replace with your real key

// export default function ChatScreen() {
//   const [input, setInput] = useState("");
//   const [messages, setMessages] = useState([]);

//   const sendMessage = async () => {
//     if (!input.trim()) return;

//     const newMsg = { role: "user", content: input };
//     setMessages((prev) => [...prev, newMsg]);
//     setInput("");

//     try {
//       const res = await axios.post(
//         `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
//         {
//           contents: [{ parts: [{ text: input }] }],
//         },
//         { headers: { "Content-Type": "application/json" } }
//       );

//       const reply =
//         res.data.candidates?.[0]?.content?.parts?.[0]?.text ||
//         "No response from Gemini";

//       setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
//     } catch (err) {
//       console.error(err.response?.data || err.message);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <ScrollView style={styles.chatBox}>
//         {messages.map((msg, idx) => (
//           <Text
//             key={idx}
//             style={[
//               styles.message,
//               msg.role === "user" ? styles.user : styles.assistant,
//             ]}
//           >
//             {msg.role === "user" ? "You: " : "AI: "}
//             {msg.content}
//           </Text>
//         ))}
//       </ScrollView>

//       <TextInput
//         value={input}
//         onChangeText={setInput}
//         placeholder="Type a message..."
//         style={styles.input}
//       />
//       <Button title="Send" onPress={sendMessage} />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 20, backgroundColor: "#fff" },
//   chatBox: { flex: 1, marginBottom: 10 },
//   message: { marginVertical: 4, fontSize: 16 },
//   user: { color: "blue" },
//   assistant: { color: "green" },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     padding: 10,
//     marginBottom: 10,
//     borderRadius: 5,
//   },
// });
