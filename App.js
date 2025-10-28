import "react-native-gesture-handler";
import React, { useEffect, useState } from "react";
import { Alert, Platform } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { Provider as PaperProvider, DefaultTheme, DarkTheme } from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import messaging from "@react-native-firebase/messaging";

// Screens
import SplashScreen from "./src/screens/SplashScreen";
import OnboardingScreen from "./src/screens/OnboardingScreen";
import LoginScreen from "./src/screens/LoginScreen";
import ForgotPasswordScreen from "./src/screens/ForgotPasswordScreen";
import VerifyAccountScreen from "./src/screens/VerifyAccountScreen";
import HomeScreen from "./src/screens/HomeScreen";
import NotificationScreen from "./src/screens/Notification";

const Stack = createStackNavigator();

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const [isDarkTheme] = useState(false);
  const [notifications, setNotifications] = useState([]);

  // load persisted notifications at startup
  const loadNotifications = async () => {
    try {
      const raw = await AsyncStorage.getItem("notifications");
      if (raw) {
        const parsed = JSON.parse(raw);
        setNotifications(parsed);
        console.log("Loaded persisted notifications:", parsed.length);
      }
    } catch (err) {
      console.warn("Error loading notifications:", err);
    }
  };

  // persist helper
  const persistNotifications = async (next) => {
    try {
      await AsyncStorage.setItem("notifications", JSON.stringify(next));
    } catch (err) {
      console.warn("AsyncStorage write error:", err);
    }
  };

  // wrapper that updates state and persists
  const updateNotifications = (updater) => {
    if (typeof updater === "function") {
      setNotifications((prev) => {
        const next = updater(prev);
        persistNotifications(next);
        return next;
      });
    } else {
      setNotifications(updater);
      persistNotifications(updater);
    }
  };

  // Register Expo push token and Android channel
  async function registerForPushNotificationsAsync() {
    if (!Device.isDevice) {
      console.log("Must use physical device for push notifications");
      return;
    }

    try {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== "granted") {
        Alert.alert("Permission required", "Enable notifications in settings");
        return;
      }

      const tokenData = await Notifications.getExpoPushTokenAsync();
      console.log("Expo Push Token:", tokenData.data);

      if (Platform.OS === "android") {
        await Notifications.setNotificationChannelAsync("default", {
          name: "default",
          importance: Notifications.AndroidImportance.MAX,
        });
      }
    } catch (err) {
      console.warn("Notification registration error:", err);
    }
  }

  useEffect(() => {
    let unsubscribeOnMessage = null;

    // Setup firebase messaging handlers
    const setupFirebaseMessaging = async () => {
      try {
        const authStatus = await messaging().requestPermission();
        const enabled =
          authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
          authStatus === messaging.AuthorizationStatus.PROVISIONAL;

        if (enabled) {
          console.log("Firebase permission granted");
        }
      } catch (err) {
        console.warn("messaging permission error:", err);
      }

      // Foreground messages: show a local notification and persist
      unsubscribeOnMessage = messaging().onMessage(async (remoteMessage) => {
        console.log("FCM onMessage (foreground):", remoteMessage);

        const title = remoteMessage.notification?.title || "Notification";
        const body = remoteMessage.notification?.body || remoteMessage.data?.body || "You have a new message";

        // show local notification so user sees it
        try {
          await Notifications.scheduleNotificationAsync({
            content: {
              title,
              body,
              data: remoteMessage.data || {},
              sound: "default",
              android: {
                channelId: "default",
                importance: Notifications.AndroidImportance.MAX,
              },
            },
            trigger: null,
          });
        } catch (err) {
          console.warn("Failed to show local notification:", err);
        }

        // persist to top-level state
        const newNotification = {
          title,
          description: body,
          time: new Date().toLocaleTimeString(),
          data: remoteMessage.data || {},
        };

        updateNotifications((prev) => [newNotification, ...(prev || [])].slice(0, 50));
      });

      // When a notification opens the app from background
      messaging().onNotificationOpenedApp(async (remoteMessage) => {
        console.log("onNotificationOpenedApp:", remoteMessage);
        if (!remoteMessage) return;

        const title = remoteMessage.notification?.title || remoteMessage.data?.title || "Notification";
        const body = remoteMessage.notification?.body || remoteMessage.data?.body || "You have a message";

        const newNotification = {
          title,
          description: body,
          time: new Date().toLocaleTimeString(),
          data: remoteMessage.data || {},
        };

        // persist: this makes sure when user opens via notification, it is saved
        updateNotifications((prev) => [newNotification, ...(prev || [])].slice(0, 50));

        // optionally navigate to notification screen
        // navigationRef.current?.navigate('Notifications');
      });

      // If app was launched by a notification (cold start)
      const initial = await messaging().getInitialNotification();
      if (initial) {
        console.log("getInitialNotification:", initial);
        const title = initial.notification?.title || initial.data?.title || "Notification";
        const body = initial.notification?.body || initial.data?.body || "You have a message";

        const newNotification = {
          title,
          description: body,
          time: new Date().toLocaleTimeString(),
          data: initial.data || {},
        };

        updateNotifications((prev) => [newNotification, ...(prev || [])].slice(0, 50));
      }
    };

    // run setup
    loadNotifications();
    registerForPushNotificationsAsync();
    setupFirebaseMessaging();

    return () => {
      if (unsubscribeOnMessage) unsubscribeOnMessage();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <PaperProvider theme={isDarkTheme ? DarkTheme : DefaultTheme}>
      <NavigationContainer theme={isDarkTheme ? DarkTheme : DefaultTheme}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
          <Stack.Screen name="VerifyAccount" component={VerifyAccountScreen} />

          <Stack.Screen name="Home">
            {(props) => (
              <HomeScreen
                {...props}
                notifications={notifications}
                setNotifications={updateNotifications}
              />
            )}
          </Stack.Screen>

          <Stack.Screen name="Notifications">
            {(props) => (
              <NotificationScreen
                {...props}
                notifications={notifications}
                setNotifications={updateNotifications}
              />
            )}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}