// src/utils/notificationHandler.js
import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-async-storage/async-storage';

export async function setupFirebaseNotifications() {
  await messaging().requestPermission();

  // Get FCM token
  const token = await messaging().getToken();
  console.log('FCM Token:', token);

  // Foreground listener
  messaging().onMessage(async remoteMessage => {
    console.log('Notification received in foreground:', remoteMessage);
    await saveNotification(remoteMessage.notification);
  });

  // Background listener
  messaging().setBackgroundMessageHandler(async remoteMessage => {
    console.log('Notification received in background:', remoteMessage);
    await saveNotification(remoteMessage.notification);
  });
}

async function saveNotification(notification) {
  try {
    const existing = await AsyncStorage.getItem('notifications');
    const notifications = existing ? JSON.parse(existing) : [];
    const newItem = {
      title: notification.title,
      description: notification.body,
      time: new Date().toLocaleTimeString(),
    };
    await AsyncStorage.setItem('notifications', JSON.stringify([newItem, ...notifications]));
  } catch (e) {
    console.error('Error saving notification:', e);
  }
}
