import 'react-native-gesture-handler';
import { registerRootComponent } from 'expo';
import messaging from '@react-native-firebase/messaging';
import App from './App';
import backgroundMessageHandler from './backgroundMessageHandler';

// Safe background message handler
try {
  if (messaging && typeof messaging().setBackgroundMessageHandler === 'function') {
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      try {
        await backgroundMessageHandler(remoteMessage);
      } catch (e) {
        console.warn('Background handler failed:', e);
      }
    });
  }
} catch (err) {
  console.warn('Firebase messaging not initialized:', err);
}

// Register App (Expo entry point)
registerRootComponent(App);
