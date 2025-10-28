import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  Animated,
  Dimensions,
  Vibration,
  LayoutAnimation,
  Platform,
  UIManager,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  PanGestureHandler,
  GestureHandlerRootView,
  State,
} from "react-native-gesture-handler";
import { useIsFocused } from "@react-navigation/native";

const SCREEN_WIDTH = Dimensions.get("window").width;

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

/**
 * NotificationItem remains the same as before — animates collapse and then calls onDelete(index)
 */
function NotificationItem({ item, index, onDelete }) {
  const deleteWidth = 96;
  const translateX = useRef(new Animated.Value(0)).current;
  const rowHeight = useRef(new Animated.Value(84)).current;
  const rowOpacity = rowHeight.interpolate({
    inputRange: [0, 84],
    outputRange: [0, 1],
  });

  const clampedTranslate = translateX.interpolate({
    inputRange: [-SCREEN_WIDTH, -deleteWidth, 0],
    outputRange: [-deleteWidth, -deleteWidth, 0],
    extrapolate: "clamp",
  });

  const onGestureEvent = Animated.event(
    [{ nativeEvent: { translationX: translateX } }],
    { useNativeDriver: true }
  );

  const onHandlerStateChange = ({ nativeEvent }) => {
    if (
      nativeEvent.state === State.END ||
      nativeEvent.oldState === State.ACTIVE
    ) {
      const tras = nativeEvent.translationX || 0;
      const triggerThreshold = -50;
      if (tras < triggerThreshold) {
        Animated.timing(translateX, {
          toValue: -deleteWidth,
          duration: 150,
          useNativeDriver: true,
        }).start(() => {
          Animated.timing(rowHeight, {
            toValue: 0,
            duration: 220,
            useNativeDriver: false,
          }).start(() => {
            onDelete(index);
          });
        });
      } else {
        Animated.spring(translateX, {
          toValue: 0,
          bounciness: 0,
          useNativeDriver: true,
        }).start();
      }
    }
  };

  return (
    <Animated.View
      style={[
        styles.itemWrapper,
        { height: rowHeight, opacity: rowOpacity },
      ]}
    >
      <View style={styles.swipeContainer}>
        <View
          style={[
            styles.deleteBackground,
            { width: deleteWidth, right: 16 },
          ]}
          pointerEvents="none"
        >
          <Ionicons name="trash-outline" size={26} color="#fff" />
        </View>

        <PanGestureHandler
          onGestureEvent={onGestureEvent}
          onHandlerStateChange={onHandlerStateChange}
        >
          <Animated.View
            style={[
              styles.card,
              {
                transform: [{ translateX: clampedTranslate }],
                marginRight: 16,
              },
            ]}
          >
            <View style={styles.iconContainer}>
              <View style={styles.iconBg}>
                <Ionicons
                  name={item.icon || "notifications-outline"}
                  size={20}
                  color={item.iconColor || "#2B6DF6"}
                />
              </View>
            </View>

            <View style={styles.textContainer}>
              <View style={styles.rowTop}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.time}>{item.time || "Just now"}</Text>
              </View>
              <Text style={styles.description} numberOfLines={2}>
                {item.description}
              </Text>
            </View>
          </Animated.View>
        </PanGestureHandler>
      </View>
    </Animated.View>
  );
}

/**
 * Top-level NotificationScreen:
 * - uses notifications prop directly (keeps in sync with App state)
 * - setNotifications prop is used to mutate top-level state
 * - if setNotifications is not provided, falls back to persisting to AsyncStorage
 * - logs updates to help debug why UI might not refresh
 */
export default function NotificationScreen({
  navigation,
  notifications = [],
  setNotifications,
}) {
  const [lastDeleted, setLastDeleted] = useState(null);
  const [showUndo, setShowUndo] = useState(false);
  const undoTimerRef = useRef(null);
  const isFocused = useIsFocused();

  // Debugging: log when notifications prop changes
  useEffect(() => {
    console.log("NotificationScreen - notifications prop changed:", notifications);
  }, [notifications]);

  // If the screen becomes focused, ensure we have the latest persisted notifications
  // (useful if App didn't pass down a setter or something persisted changed)
  useEffect(() => {
    const reloadIfNeeded = async () => {
      try {
        const raw = await AsyncStorage.getItem("notifications");
        const persisted = raw ? JSON.parse(raw) : [];
        // If app didn't pass setNotifications, or persisted differs from prop, reconcile
        const persistedLen = persisted?.length || 0;
        const propLen = notifications?.length || 0;
        if (persistedLen !== propLen) {
          console.log("NotificationScreen - reloading from AsyncStorage (focused) ->", persistedLen);
          if (setNotifications) {
            // update top-level state (this will also persist via App wrapper)
            setNotifications(() => persisted);
          }
        }
      } catch (e) {
        console.warn("Failed to reload persisted notifications:", e);
      }
    };

    if (isFocused) reloadIfNeeded();
  }, [isFocused, notifications, setNotifications]);

  useEffect(() => {
    return () => {
      if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    };
  }, []);

  const persist = async (next) => {
    // If App provided setNotifications it should persist; otherwise persist here
    if (setNotifications) {
      setNotifications(() => next);
    } else {
      try {
        await AsyncStorage.setItem("notifications", JSON.stringify(next));
      } catch (e) {
        console.warn("AsyncStorage write error:", e);
      }
    }
  };

  const handleDelete = (index) => {
    const removed = notifications[index];
    const updated = [...notifications];
    updated.splice(index, 1);

    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

    persist(updated);
    setLastDeleted({ type: "single", item: removed, index });
    setShowUndo(true);
    Vibration.vibrate(10);

    if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    undoTimerRef.current = setTimeout(() => {
      setShowUndo(false);
      undoTimerRef.current = null;
    }, 3500);
  };

  const handleClearAll = () => {
    if (!notifications || notifications.length === 0) {
      Alert.alert("Nothing to clear", "You don't have any notifications to clear.");
      return;
    }

    Alert.alert(
      "Clear all notifications",
      "Are you sure you want to delete all notifications? You can undo for a short time.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear All",
          style: "destructive",
          onPress: () => {
            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
            const allItems = [...notifications];
            persist([]);
            setLastDeleted({ type: "clearAll", items: allItems });
            setShowUndo(true);
            Vibration.vibrate(10);

            if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
            undoTimerRef.current = setTimeout(() => {
              setShowUndo(false);
              undoTimerRef.current = null;
            }, 3500);
          },
        },
      ],
      { cancelable: true }
    );
  };

  const handleUndo = () => {
    if (!lastDeleted) return;

    if (lastDeleted.type === "single") {
      const restored = [...notifications];
      restored.splice(lastDeleted.index, 0, lastDeleted.item);
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      persist(restored);
    } else if (lastDeleted.type === "clearAll") {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      persist(lastDeleted.items);
    }

    setShowUndo(false);
    setLastDeleted(null);

    if (undoTimerRef.current) {
      clearTimeout(undoTimerRef.current);
      undoTimerRef.current = null;
    }
  };

  const renderItem = ({ item, index }) => {
    return <NotificationItem item={item} index={index} onDelete={handleDelete} />;
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={26} color="#111" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Notifications</Text>

          <TouchableOpacity
            onPress={handleClearAll}
            style={styles.clearAllButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="trash-outline" size={22} color={notifications.length ? "#FF4D4F" : "#ccc"} />
          </TouchableOpacity>
        </View>

        {(!notifications || notifications.length === 0) ? (
          <View style={styles.emptyState}>
            <Ionicons name="notifications-off-outline" size={68} color="#ccc" />
            <Text style={styles.emptyText}>No notifications yet</Text>
            <Text style={styles.emptySubText}>
              You’ll see your recent activity here
            </Text>
          </View>
        ) : (
          <FlatList
            data={notifications}
            keyExtractor={(_, i) => i.toString()}
            renderItem={renderItem}
            contentContainerStyle={styles.listContainer}
            removeClippedSubviews={true}
            keyboardShouldPersistTaps="handled"
            extraData={notifications} // ensure FlatList re-renders on prop change
          />
        )}

        {showUndo && (
          <View style={styles.snackbar}>
            <Text style={styles.snackbarText}>
              {lastDeleted?.type === "clearAll" ? "All notifications deleted" : "Notification deleted"}
            </Text>
            <TouchableOpacity onPress={handleUndo}>
              <Text style={styles.snackbarUndo}>UNDO</Text>
            </TouchableOpacity>
          </View>
        )}
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

// --- styles (same look as earlier) ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f7fb",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 48,
    paddingBottom: 12,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderColor: "#f0f0f3",
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "700",
    color: "#111",
  },
  backButton: {
    width: 36,
  },
  clearAllButton: {
    width: 36,
    alignItems: "flex-end",
  },
  listContainer: {
    paddingTop: 12,
    paddingBottom: 32,
  },
  itemWrapper: {
    marginHorizontal: 16,
    marginBottom: 12,
    overflow: "hidden",
  },
  swipeContainer: {
    position: "relative",
  },
  deleteBackground: {
    position: "absolute",
    top: 0,
    bottom: 0,
    borderTopRightRadius: 14,
    borderBottomRightRadius: 14,
    backgroundColor: "#FF4D4F",
    justifyContent: "center",
    alignItems: "center",
    paddingRight: 12,
    paddingLeft: 12,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
    alignItems: "center",
  },
  iconContainer: {
    marginRight: 12,
  },
  iconBg: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#eaf2ff",
    alignItems: "center",
    justifyContent: "center",
  },
  textContainer: {
    flex: 1,
  },
  rowTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1f2937",
    flex: 1,
    marginRight: 8,
  },
  time: {
    fontSize: 12,
    color: "#9aa0a6",
  },
  description: {
    fontSize: 14,
    color: "#616e7a",
    lineHeight: 18,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#555",
    marginTop: 14,
  },
  emptySubText: {
    fontSize: 14,
    color: "#888",
    marginTop: 4,
    textAlign: "center",
  },
  snackbar: {
    position: "absolute",
    bottom: 30,
    left: 20,
    right: 20,
    backgroundColor: "#222",
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 10,
    elevation: 6,
  },
  snackbarText: {
    color: "#fff",
    fontSize: 14,
  },
  snackbarUndo: {
    color: "#4CC9F0",
    fontWeight: "700",
    fontSize: 14,
  },
});