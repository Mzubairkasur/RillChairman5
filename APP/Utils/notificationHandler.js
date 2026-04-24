import messaging from "@react-native-firebase/messaging";
import notifee, { AndroidImportance } from "@notifee/react-native";

export const setupNotificationListener = () => {
  const unsubscribe = messaging().onMessage(async (remoteMessage) => {
    console.log("Foreground FCM:", remoteMessage);

    const { title, body } = remoteMessage.notification || remoteMessage.data;

    async function onDisplayNotification() {
      await notifee.requestPermission();

      try {
        const channelId = await notifee.createChannel({
          id: "foreground_notifications",
          name: "Default Channel",
          smallIcon: "ic_launcher", // Change if you have a custom icon
          sound: "default",
          importance: AndroidImportance.HIGH,
        });

        await notifee.displayNotification({
          title: title || "New Notification",
          body: body || "",
          android: {
            channelId,
            sound: "default",
            pressAction: { id: "default" },
          },
        });
      } catch (error) {
        console.error("Notification Error:", error);
      }
    }

    async function onDisplayNotificationBackground() {
      await notifee.requestPermission();

      messaging().setBackgroundMessageHandler(async (remoteMessage) => {
        console.log("📩 Background message received:", remoteMessage);

        await notifee.displayNotification({
          title: title || "Background Notification",
          body: body || "",
          android: {
            channelId: "foreground_notifications",
            sound: "default",
            pressAction: { id: "default" },
          },
        });
      });
    }

    onDisplayNotification();
    onDisplayNotificationBackground();
  });

  return unsubscribe;
};
