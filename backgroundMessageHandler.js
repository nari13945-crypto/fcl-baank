import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Background message handler.
 * - Called by React Native Firebase when a message arrives while app is backgrounded / killed (Android).
 * - Persist the notification into AsyncStorage so the Notification UI shows it later.
 *
 * Notes:
 * - This runs in a headless JS context on Android. Do not import UI libs here.
 * - iOS does not execute JS when app is killed; use server-side persistence or handle getInitialNotification on launch.
 */
export default async function backgroundMessageHandler(remoteMessage) {
  try {
    if (!remoteMessage) return;

    const title = remoteMessage.notification?.title || remoteMessage.data?.title || 'Notification';
    const body = remoteMessage.notification?.body || remoteMessage.data?.body || 'You have a message';

    const newNotification = {
      title,
      description: body,
      time: new Date().toLocaleTimeString(),
      data: remoteMessage.data || {},
      // optional: mark source so you can debug
      __receivedAt: Date.now(),
    };

    // read existing
    const raw = await AsyncStorage.getItem('notifications');
    const existing = raw ? JSON.parse(raw) : [];

    // prepend and limit
    const next = [newNotification, ...existing].slice(0, 50);

    await AsyncStorage.setItem('notifications', JSON.stringify(next));
    // no console logs here because headless context may not show them reliably,
    // but it's OK to include them if you need debugging.
    return true;
  } catch (err) {
    // swallow errors so headless task doesn't crash
    console.warn('backgroundMessageHandler error:', err);
    return false;
  }
}