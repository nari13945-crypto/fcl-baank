import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Modal,
  TextInput,
  ScrollView,
  Dimensions,
  Alert,
  Switch,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { LineChart } from "react-native-chart-kit";

/*
  This HomeScreen receives `notifications` and `setNotifications` from App.js.
  The bottom navigation is internal (selectedTab). Card and Profile screens
  are part of the same component and rendered via selectedTab value.
*/

function SettingsModal({
  visible,
  onClose,
  theme,
  setTheme,
  language,
  setLanguage,
}) {
  const [stack, setStack] = useState([]);
  const [notifSettings, setNotifSettings] = useState({
    push: true,
    email: false,
    inApp: true,
  });
  const [passwords, setPasswords] = useState({
    current: "",
    newPass: "",
    confirm: "",
  });

  const languages = [
    { key: "en", label: "English" },
    { key: "es", label: "Español" },
    { key: "fr", label: "Français" },
  ];

  const push = (screen) => setStack((s) => [...s, screen]);
  const pop = () => setStack((s) => s.slice(0, -1));
  const current = stack.length ? stack[stack.length - 1] : "root";

  const toggleNotif = (k) => setNotifSettings((s) => ({ ...s, [k]: !s[k] }));

  const handleSavePassword = () => {
    if (!passwords.current || !passwords.newPass || passwords.newPass !== passwords.confirm) {
      Alert.alert("Error", "Please check password fields and try again.");
      return;
    }
    Alert.alert("Success", "Password changed (demo).");
    setPasswords({ current: "", newPass: "", confirm: "" });
    pop();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={() => {
        setStack([]);
        onClose();
      }}
    >
      <View style={styles.settingsModalBg}>
        <View style={styles.settingsModalContent}>
          <View style={styles.settingsModalHeaderRow}>
            {current !== "root" ? (
              <Pressable onPress={pop} style={{ padding: 6 }}>
                <Ionicons name="chevron-back" size={20} color="#3762FF" />
              </Pressable>
            ) : (
              <View style={{ width: 36 }} />
            )}

            <Text style={styles.settingsModalTitle}>
              {current === "root" && "Settings"}
              {current === "changePassword" && "Change Password"}
              {current === "notifications" && "Notifications"}
              {current === "language" && "Language"}
              {current === "theme" && "Theme"}
            </Text>

            <Pressable
              onPress={() => {
                setStack([]);
                onClose();
              }}
              style={styles.settingsCloseIconBtn}
              android_ripple={{ color: "transparent" }}
            >
              <Ionicons name="close" size={20} color="#000" />
            </Pressable>
          </View>

          {current === "root" && (
            <View>
              <Pressable
                onPress={() => push("changePassword")}
                style={({ pressed }) => [
                  styles.settingRowPlain,
                  pressed && styles.pressedRowPlain,
                ]}
                android_ripple={{ color: "transparent" }}
              >
                <View style={styles.settingRowLeft}>
                  <Ionicons name="lock-closed-outline" size={18} color="#3762FF" />
                  <Text style={styles.settingLabel}>Change Password</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#999" />
              </Pressable>

              <Pressable
                onPress={() => push("notifications")}
                style={({ pressed }) => [
                  styles.settingRowPlain,
                  pressed && styles.pressedRowPlain,
                ]}
                android_ripple={{ color: "transparent" }}
              >
                <View style={styles.settingRowLeft}>
                  <Ionicons name="notifications-outline" size={18} color="#3762FF" />
                  <Text style={styles.settingLabel}>Notifications</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#999" />
              </Pressable>

              <Pressable
                onPress={() => push("language")}
                style={({ pressed }) => [
                  styles.settingRowPlain,
                  pressed && styles.pressedRowPlain,
                ]}
                android_ripple={{ color: "transparent" }}
              >
                <View style={styles.settingRowLeft}>
                  <Ionicons name="language-outline" size={18} color="#3762FF" />
                  <Text style={styles.settingLabel}>Change Language</Text>
                </View>
                <Text style={styles.settingValue}>
                  {languages.find((l) => l.key === language)?.label || language}
                </Text>
              </Pressable>

              <Pressable
                onPress={() => push("theme")}
                style={({ pressed }) => [
                  styles.settingRowPlain,
                  pressed && styles.pressedRowPlain,
                ]}
                android_ripple={{ color: "transparent" }}
              >
                <View style={styles.settingRowLeft}>
                  <Ionicons name="color-palette-outline" size={18} color="#3762FF" />
                  <Text style={styles.settingLabel}>Theme</Text>
                </View>
                <Text style={styles.settingValue}>{theme === "dark" ? "Dark" : "Light"}</Text>
              </Pressable>
            </View>
          )}

          {current === "changePassword" && (
            <View style={{ paddingTop: 6 }}>
              <TextInput
                placeholder="Current password"
                secureTextEntry
                value={passwords.current}
                onChangeText={(t) => setPasswords((p) => ({ ...p, current: t }))}
                style={styles.modalInput}
              />
              <TextInput
                placeholder="New password"
                secureTextEntry
                value={passwords.newPass}
                onChangeText={(t) => setPasswords((p) => ({ ...p, newPass: t }))}
                style={styles.modalInput}
              />
              <TextInput
                placeholder="Confirm new password"
                secureTextEntry
                value={passwords.confirm}
                onChangeText={(t) => setPasswords((p) => ({ ...p, confirm: t }))}
                style={styles.modalInput}
              />
              <TouchableOpacity style={[styles.saveBtn, { alignSelf: "stretch", marginTop: 12 }]} onPress={handleSavePassword}>
                <Text style={{ color: "#fff", fontWeight: "bold" }}>Save Password</Text>
              </TouchableOpacity>
            </View>
          )}

          {current === "notifications" && (
            <View style={{ paddingTop: 6 }}>
              <View style={styles.notifRow}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Ionicons name="notifications-outline" size={18} color="#3762FF" />
                  <Text style={styles.settingLabel}>Push Notifications</Text>
                </View>
                <Switch value={notifSettings.push} onValueChange={() => toggleNotif("push")} />
              </View>

              <View style={styles.notifRow}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Ionicons name="mail-outline" size={18} color="#3762FF" />
                  <Text style={styles.settingLabel}>Email Notifications</Text>
                </View>
                <Switch value={notifSettings.email} onValueChange={() => toggleNotif("email")} />
              </View>

              <View style={styles.notifRow}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Ionicons name="chatbubble-ellipses-outline" size={18} color="#3762FF" />
                  <Text style={styles.settingLabel}>In-app Notifications</Text>
                </View>
                <Switch value={notifSettings.inApp} onValueChange={() => toggleNotif("inApp")} />
              </View>

              <TouchableOpacity style={[styles.saveBtn, { alignSelf: "stretch", marginTop: 12 }]} onPress={() => { Alert.alert("Saved", "Notification preferences saved (demo)."); pop(); }}>
                <Text style={{ color: "#fff", fontWeight: "bold" }}>Save</Text>
              </TouchableOpacity>
            </View>
          )}

          {current === "language" && (
            <View style={{ paddingTop: 6 }}>
              {languages.map((lang) => (
                <Pressable key={lang.key} onPress={() => { setLanguage(lang.key); Alert.alert("Language", `${lang.label} selected (demo)`); pop(); }} style={({ pressed }) => [styles.languageRow, language === lang.key && styles.languageRowSelected, pressed && styles.pressedRowPlain]} android_ripple={{ color: "transparent" }}>
                  <Text style={{ fontSize: 15, color: language === lang.key ? "#fff" : "#222" }}>{lang.label}</Text>
                  {language === lang.key && <Ionicons name="checkmark" size={18} color="#fff" />}
                </Pressable>
              ))}
            </View>
          )}

          {current === "theme" && (
            <View style={{ paddingTop: 6 }}>
              <Pressable onPress={() => { setTheme("light"); Alert.alert("Theme", "Light mode selected (demo)"); pop(); }} style={({ pressed }) => [styles.themeRow, theme === "light" && styles.languageRowSelected, pressed && styles.pressedRowPlain]} android_ripple={{ color: "transparent" }}>
                <Text style={{ color: theme === "light" ? "#fff" : "#222" }}>Light</Text>
              </Pressable>

              <Pressable onPress={() => { setTheme("dark"); Alert.alert("Theme", "Dark mode selected (demo)"); pop(); }} style={({ pressed }) => [styles.themeRow, theme === "dark" && styles.languageRowSelected, pressed && styles.pressedRowPlain]} android_ripple={{ color: "transparent" }}>
                <Text style={{ color: theme === "dark" ? "#fff" : "#222" }}>Dark</Text>
              </Pressable>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}

// Main screen component
export default function HomeProfileScreen({
  navigation,
  notifications = [],
  setNotifications,
}) {
  const [selectedTab, setSelectedTab] = useState("Home");
  const [profileImage, setProfileImage] = useState(require("../../assets/2.jpg"));
  const [showImageModal, setShowImageModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  const [theme, setTheme] = useState("light");
  const [language, setLanguage] = useState("en");

  const [name, setName] = useState("Jonathan Cuody");
  const [email, setEmail] = useState("jonathancuoy@gmail.com");
  const [phone, setPhone] = useState("9989198525");
  const [address, setAddress] = useState(
    "10-2-289/A/1, Shanti Nagar, Banjara Hills, Hyderabad, Telangana 500034"
  );

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled && result.assets.length > 0) {
      setProfileImage({ uri: result.assets[0].uri });
      setShowImageModal(false);
    }
  };

  const takePhoto = async () => {
    let result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled && result.assets.length > 0) {
      setProfileImage({ uri: result.assets[0].uri });
      setShowImageModal(false);
    }
  };

  const removePhoto = () => {
    setProfileImage(require("../../assets/2.jpg"));
    setShowImageModal(false);
  };

  const handleGoBack = () => {
    setSelectedTab("Home");
  };

  const handleLogout = () => {
    navigation.replace("Login");
  };

  function FooterNavItem({ icon, label, selected, onPress }) {
    return (
      <TouchableOpacity style={styles.footerNavItemWrap} onPress={onPress} activeOpacity={0.8}>
        <Ionicons name={icon} size={28} color={selected ? "#0a0a0aff" : "#A0A0A0"} />
        <Text style={[styles.footerNavLabel, selected && { color: "#101011ff", fontWeight: "bold" }]}>{label}</Text>
      </TouchableOpacity>
    );
  }

  // Home content
  const renderHome = () => (
    <ScrollView style={{ flex: 1, backgroundColor: theme === "dark" ? "#0f0f12" : "#fff" }}>
      <View style={styles.headerRow}>
        <Text style={styles.homeTitle}>Home</Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TouchableOpacity
            style={styles.notifBellBtn}
            onPress={() => navigation.navigate("Notifications")}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="notifications-outline" size={26} color="#3762FF" />
            {notifications && notifications.length > 0 && (
              <View style={styles.notifBadge}>
                <Text style={styles.notifBadgeText}>
                  {notifications.length > 9 ? "9+" : notifications.length}
                </Text>
              </View>
            )}
          </TouchableOpacity>
          <Image source={profileImage} style={styles.avatarHome} />
        </View>
      </View>

      <View style={styles.statsGrid}>
        <View style={styles.statBox}>
          <View style={styles.statTopRow}>
            <View style={styles.statIconWrap}>
              <Ionicons name="grid-outline" size={16} color="#3762FF" />
            </View>
            <Text style={styles.statLabel}>Total Menus</Text>
          </View>
          <Text style={styles.statNumber}>140</Text>
        </View>

        <View style={styles.statBox}>
          <View style={styles.statTopRow}>
            <View style={styles.statIconWrap}>
              <Ionicons name="bag-outline" size={16} color="#3762FF" />
            </View>
            <Text style={styles.statLabel}>Total Orders</Text>
          </View>
          <Text style={styles.statNumber}>175</Text>
        </View>

        <View style={styles.statBox}>
          <View style={styles.statTopRow}>
            <View style={styles.statIconWrap}>
              <Ionicons name="people-outline" size={16} color="#3762FF" />
            </View>
            <Text style={styles.statLabel}>Total Clients</Text>
          </View>
          <Text style={styles.statNumber}>263</Text>
        </View>

        <View style={styles.statBox}>
          <View style={styles.statTopRow}>
            <View style={styles.statIconWrap}>
              <Ionicons name="cash-outline" size={16} color="#3762FF" />
            </View>
            <Text style={styles.statLabel}>Total Revenue</Text>
          </View>
          <Text style={styles.statNumber}>$13,755</Text>
        </View>
      </View>

      <View style={styles.revenueCard}>
        <View style={styles.revenueHeader}>
          <Text style={styles.revenueTitle}>Revenue</Text>
          <TouchableOpacity style={styles.weeklyBtn}>
            <Text style={styles.weeklyTxt}>Weekly</Text>
            <Ionicons name="chevron-down" size={16} color="#51b14e" />
          </TouchableOpacity>
        </View>
        <View style={styles.revenueRow}>
          <View>
            <Text style={styles.revenueBig}>$7,258</Text>
            <Text style={styles.revenueSmall}>Total Revenue</Text>
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text style={styles.revenueBig}>$1,139</Text>
            <Text style={styles.revenueSmall}>Avg. Revenue</Text>
          </View>
        </View>


        <LineChart
          data={{
            labels: ["S", "M", "T", "W", "T", "F", "S"],
            datasets: [
              { data: [5000, 12000, 9000, 15000, 13000, 17000, 14000], color: () => "#3762FF", strokeWidth: 3 },
              { data: [6000, 13000, 11000, 9000, 10000, 12000, 9000], color: () => "#4CC9F0", strokeWidth: 3 },
            ],
          }}
          width={Dimensions.get("window").width - 50}
          height={220}
          withDots
          withShadow={false}
          yAxisLabel="$"
          chartConfig={{
            backgroundColor: "#fff",
            backgroundGradientFrom: "#fff",
            backgroundGradientTo: "#fff",
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(55, 98, 255, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
            propsForDots: { r: "5", strokeWidth: "2", stroke: "#fff" },
          }}
          bezier
          style={{ marginTop: 12, borderRadius: 12 }}
        />
      </View>
    </ScrollView>
  );

  // -----------------------
  // REPLACED: Analytics UI
  // -----------------------
  const renderAnalytics = () => {
    const chartWidth = Dimensions.get("window").width - 40;
    const chartHeight = 230;

    // small local transactions for this screen (keeps function self-contained)
    const recentTx = [
      { id: "1", name: "Jenny Wilson", time: "Today, 12:50 PM", amount: -190 },
      { id: "2", name: "Lucas Oliver", time: "Today, 09:30 AM", amount: 70 },
      { id: "3", name: "Ava Martin", time: "Yesterday, 05:10 PM", amount: -24 },
    ];

    return (
      <ScrollView style={{ flex: 1, backgroundColor: "#F5F7FB" }} contentContainerStyle={{ paddingBottom: 110 }}>
        <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 18, paddingTop: 36, paddingBottom: 8 }}>
          <TouchableOpacity onPress={() => setSelectedTab("Home")}>
            <Ionicons name="chevron-back" size={22} color="#111" />
          </TouchableOpacity>

          {/* centered bold heading */}
          <Text style={{ position: "absolute", left: 0, right: 0, textAlign: "center", fontSize: 20, fontWeight: "800", color: "#222" }}>
            Analytics
          </Text>

          <View style={{ width: 36 }} />
        </View>

        <View style={{ paddingHorizontal: 16 }}>
          <View style={{ backgroundColor: "#fff", borderRadius: 12, padding: 12, shadowColor: "#000", shadowOpacity: 0.03, elevation: 1 }}>
            <LineChart
              data={{
                labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
                datasets: [
                  { data: [5000, 12000, 9000, 15000, 13000, 17000, 14000], color: () => "#3762FF", strokeWidth: 3 },
                  { data: [6000, 13000, 11000, 9000, 10000, 12000, 9000], color: () => "#4CC9F0", strokeWidth: 3 },
                ],
              }}
              width={chartWidth}
              height={chartHeight}
              withDots
              withVerticalLines
              withHorizontalLines={false}
              fromZero
              chartConfig={{
                backgroundGradientFrom: "#ffffff",
                backgroundGradientTo: "#ffffff",
                decimalPlaces: 0,
                color: (opacity = 1) => `rgba(55, 98, 255, ${opacity})`,
                labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
                propsForDots: { r: "4", strokeWidth: "2", stroke: "#fff" },
                strokeWidth: 3,
              }}
              bezier
              style={{ borderRadius: 12 }}
            />
          </View>

          {/* small summary cards */}
          <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 18 }}>
            <View style={{ flex: 1, backgroundColor: "#F3F7FF", borderRadius: 12, padding: 14, marginRight: 8 }}>
              <Text style={{ fontWeight: "700", fontSize: 16, color: "#111" }}>$10,567.00</Text>
              <Text style={{ color: "#666", marginTop: 6 }}>Income</Text>
            </View>

            <View style={{ flex: 1, backgroundColor: "#FEF7F7", borderRadius: 12, padding: 14, marginLeft: 8 }}>
              <Text style={{ fontWeight: "700", fontSize: 16, color: "#111" }}>$4,978.00</Text>
              <Text style={{ color: "#666", marginTop: 6 }}>Expense</Text>
            </View>
          </View>

          {/* Recent transactions */}
          <View style={{ marginTop: 18, backgroundColor: "#fff", borderRadius: 12, padding: 14 }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <Text style={{ fontWeight: "700", color: "#222", fontSize: 16 }}>Recent Transactions</Text>
              <TouchableOpacity>
                <Text style={{ color: "#6B7CC6", fontWeight: "600" }}>See All</Text>
              </TouchableOpacity>
            </View>

            {recentTx.map((tx) => {
              const positive = tx.amount >= 0;
              return (
                <View key={tx.id} style={{ flexDirection: "row", alignItems: "center", paddingVertical: 8 }}>
                  <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: "#eee", justifyContent: "center", alignItems: "center", overflow: "hidden" }}>
                    <Image source={require("../../assets/oip1.jpeg")} style={{ width: 44, height: 44 }} />
                  </View>

                  <View style={{ marginLeft: 12, flex: 1 }}>
                    <Text style={{ fontWeight: "600", color: "#222" }}>{tx.name}</Text>
                    <Text style={{ color: "#9CA3AF", fontSize: 12, marginTop: 2 }}>{tx.time}</Text>
                  </View>

                  <Text style={{ fontWeight: "700", color: positive ? "#28A745" : "#FF4D4F" }}>
                    {positive ? `+$${Math.abs(tx.amount)}` : `-$${Math.abs(tx.amount)}`}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>
    );
  };

  // -----------------------
  // REPLACED: Card UI
  // -----------------------
  const renderCard = () => {
    const windowW = Dimensions.get("window").width;
    // keep card responsive
    const cardWidth = Math.min(200, windowW - 96);
    const cardHeight = Math.round(cardWidth * 1.25);

    return (
      <View style={{ flex: 1, backgroundColor: "#F4F6FB" }}>
        {/* top header */}
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingTop: 40 }}>
          <TouchableOpacity onPress={() => setSelectedTab("Home")}>
            <Ionicons name="chevron-back" size={26} color="#232323" />
          </TouchableOpacity>

          <Text style={{ fontSize: 18, fontWeight: "700", color: "#222" }}>My Wallet</Text>

          <TouchableOpacity onPress={() => Alert.alert("Add", "Add new card (demo)")}>
            <Ionicons name="add" size={26} color="#4F6EF7" />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 120 }}>
          <View style={{ marginTop: 12, backgroundColor: "#fff", borderRadius: 18, paddingVertical: 18, paddingHorizontal: 18, shadowColor: "#000", shadowOpacity: 0.06, shadowRadius: 10, elevation: 4, marginBottom: 20 }}>
            <Text style={{ color: "#222", fontWeight: "600", fontSize: 16, marginBottom: 12 }}>Your Available Card</Text>

            <View style={{ alignItems: "center", justifyContent: "center", paddingVertical: 8, position: "relative" }}>
              {/* soft back shapes */}
              <View style={{ position: "absolute", left: -20, top: 18, transform: [{ rotate: "-12deg" }], width: cardWidth * 0.9, height: cardHeight * 0.85, borderRadius: 22, backgroundColor: "#dfe9ff", opacity: 0.12 }} />
              <View style={{ position: "absolute", right: -20, top: 6, transform: [{ rotate: "10deg" }], width: cardWidth * 0.9, height: cardHeight * 0.85, borderRadius: 22, backgroundColor: "#dfe9ff", opacity: 0.08 }} />

              <View style={{ width: cardWidth, height: cardHeight, borderRadius: 18, overflow: "hidden", zIndex: 5 }}>
                <View style={{ flex: 1, backgroundColor: "#3D6EF8", padding: 18, justifyContent: "space-between", position: "relative" }}>
                  {/* decorative circles */}
                  <View style={{ position: "absolute", width: 120, height: 120, borderRadius: 60, backgroundColor: "rgba(255,255,255,0.06)", right: -28, top: -28 }} />
                  <View style={{ position: "absolute", width: 60, height: 60, borderRadius: 30, backgroundColor: "rgba(255,255,255,0.04)", left: -14, bottom: 12 }} />

                  <Text style={{ color: "#fff", fontSize: 20, fontWeight: "800" }}>VISA</Text>

                  <View>
                    <Text style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginBottom: 4 }}>Card Holder</Text>
                    <Text style={{ color: "#fff", fontSize: 16, fontWeight: "800" }}>Arfi Maulana</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          {/* Card details panel */}
          <View style={styles.walletDetailsCard}>
            <Text style={styles.walletDetailsTitle}>Card Details</Text>

            <View style={styles.walletDetailsRow}>
              <Text style={styles.walletDetailsLabel}>Card Holder Name</Text>
              <Text style={styles.walletDetailsValue}>Jonathan Cuody</Text>
            </View>

            <View style={styles.walletDetailsRow}>
              <Text style={styles.walletDetailsLabel}>Card Number</Text>
              <Text style={[styles.walletDetailsValue, styles.walletDetailsValueBold]}>2589 2568 6987 5689</Text>
            </View>

            <View style={styles.walletDetailsRow}>
              <Text style={styles.walletDetailsLabel}>Expire In</Text>
              <Text style={styles.walletDetailsValue}>10/24</Text>
            </View>

            <View style={styles.walletDetailsRow}>
              <Text style={styles.walletDetailsLabel}>CVV</Text>
              <Text style={styles.walletDetailsValue}>9100</Text>
            </View>
          </View>
        </ScrollView>
      </View>
    );
  };

  // Profile screen — full UI and uses SettingsModal
  const renderProfile = () => (
    <View style={{ flex: 1, width: "100%" }}>
      <View style={styles.profileHeaderBar}>
        <TouchableOpacity onPress={handleGoBack} style={styles.profileHeaderIconLeft}>
          <Ionicons name="arrow-back" size={28} color="#080808ff" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setShowSettingsModal(true)} style={styles.profileHeaderIconRight}>
          <Ionicons name="settings-outline" size={28} color="#0c0c0cff" />
        </TouchableOpacity>
      </View>

      <SettingsModal
        visible={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        theme={theme}
        setTheme={setTheme}
        language={language}
        setLanguage={setLanguage}
      />

      <ScrollView contentContainerStyle={{ alignItems: "center", width: "100%" }}>
        <Text style={styles.profileTitle}>Profile</Text>
        <View style={styles.avatarContainer}>
          <Image source={profileImage} style={styles.avatar} />
          <TouchableOpacity style={styles.avatarEditIcon} onPress={() => setShowImageModal(true)}>
            <Ionicons name="create-outline" size={22} color="#888" />
          </TouchableOpacity>
        </View>

        <View style={styles.centeredContainer}>
          <View style={styles.infoCard}>
            <View style={styles.infoHeaderRow}>
              <Text style={styles.infoHeader}>Personal info</Text>
              <TouchableOpacity onPress={() => setShowEditModal(true)}>
                <Text style={styles.infoHeaderEdit}>Edit</Text>
              </TouchableOpacity>
            </View>

            {showEditModal ? (
              <View>
                <View style={styles.editRow}>
                  <Ionicons name="person-outline" size={20} color="#bbb" />
                  <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Name" />
                </View>
                <View style={styles.editRow}>
                  <Ionicons name="mail-outline" size={20} color="#bbb" />
                  <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="Email" />
                </View>
                <View style={styles.editRow}>
                  <Ionicons name="call-outline" size={20} color="#bbb" />
                  <TextInput style={styles.input} value={phone} onChangeText={setPhone} placeholder="Phone" />
                </View>
                <View style={styles.editRow}>
                  <Ionicons name="home-outline" size={20} color="#bbb" />
                  <TextInput style={styles.input} value={address} onChangeText={setAddress} placeholder="Address" />
                </View>
                <TouchableOpacity onPress={() => setShowEditModal(false)} style={styles.saveBtn}>
                  <Text style={{ color: "#fff", fontWeight: "bold" }}>Save</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <>
                <View style={styles.infoRow}>
                  <Ionicons name="person-outline" size={20} color="#bbb" />
                  <Text style={styles.infoLabel}>Name</Text>
                  <Text style={styles.infoValue}>{name}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Ionicons name="mail-outline" size={20} color="#bbb" />
                  <Text style={styles.infoLabel}>E-mail</Text>
                  <Text style={styles.infoValue}>{email}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Ionicons name="call-outline" size={20} color="#bbb" />
                  <Text style={styles.infoLabel}>Phone number</Text>
                  <Text style={styles.infoValue}>{phone}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Ionicons name="home-outline" size={20} color="#bbb" />
                  <Text style={styles.infoLabel}>Home address</Text>
                  <Text style={styles.infoValue}>{address}</Text>
                </View>
              </>
            )}
          </View>
        </View>

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutBtnText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal visible={showImageModal} transparent animationType="slide" onRequestClose={() => setShowImageModal(false)}>
        <View style={styles.modalBg}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeaderRow}>
              <Text style={styles.modalTitle}>Profile Image Options</Text>
              <TouchableOpacity onPress={() => setShowImageModal(false)} style={styles.closeIconBtn}>
                <Ionicons name="close" size={26} color="#000" />
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.modalBtn} onPress={pickImage}>
              <Ionicons name="image-outline" size={20} color="#3762FF" />
              <Text style={styles.modalBtnText}>Pick from Gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalBtn} onPress={takePhoto}>
              <Ionicons name="camera-outline" size={20} color="#3762FF" />
              <Text style={styles.modalBtnText}>Take Photo</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalBtn} onPress={removePhoto}>
              <Ionicons name="trash-outline" size={20} color="#FF4D4F" />
              <Text style={[styles.modalBtnText, { color: "#FF4D4F" }]}>Remove Photo</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );

  // Main return: switch by selectedTab
  return (
    <View style={[styles.bg, theme === "dark" && { backgroundColor: "#0b0b0c" }]}>
      <View style={{ flex: 1, width: "100%" }}>
        {selectedTab === "Home"
          ? renderHome()
          : selectedTab === "Analytics"
          ? renderAnalytics()
          : selectedTab === "Card"
          ? renderCard()
          : renderProfile()}
      </View>

      <View style={styles.bottomNav}>
        <FooterNavItem icon="home-outline" label="Home" selected={selectedTab === "Home"} onPress={() => setSelectedTab("Home")} />
        <FooterNavItem icon="analytics-outline" label="Analytics" selected={selectedTab === "Analytics"} onPress={() => setSelectedTab("Analytics")} />
        <FooterNavItem icon="card-outline" label="Card" selected={selectedTab === "Card"} onPress={() => setSelectedTab("Card")} />
        <FooterNavItem icon="person-outline" label="Profile" selected={selectedTab === "Profile"} onPress={() => setSelectedTab("Profile")} />
      </View>
    </View>
  );
}

// Styles (same comprehensive styles used earlier)
const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: "#f7f8fa", position: "relative" },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginHorizontal: 24, marginBottom: 18, marginTop: 40 },
  homeTitle: { fontWeight: "700", fontSize: 22, color: "#161616" },
  avatarHome: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#eee" },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginHorizontal: 16, marginTop: 10 },
  statBox: { width: "48%", backgroundColor: "#fff", borderRadius: 12, paddingVertical: 20, paddingHorizontal: 15, marginBottom: 14, elevation: 1, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 3 },
  statNumber: { fontSize: 20, fontWeight: "bold", color: "#161616", marginBottom: 6 },
  statText: { fontSize: 13, color: "#666", fontWeight: "500" },
  revenueCard: { backgroundColor: "#fff", borderRadius: 12, marginHorizontal: 16, marginBottom: 18, padding: 16, elevation: 1 },
  revenueHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  revenueTitle: { fontWeight: "700", fontSize: 16, color: "#222" },
  weeklyBtn: { flexDirection: "row", alignItems: "center", backgroundColor: "#eaf8e9", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 2 },
  weeklyTxt: { color: "#51b14e", fontWeight: "bold", marginRight: 3, fontSize: 13 },
  revenueRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 5 },
  revenueBig: { fontSize: 22, fontWeight: "bold", color: "#222" },
  revenueSmall: { fontSize: 14, color: "#888", fontWeight: "500" },
  profileHeaderBar: { width: "100%", height: 50, marginBottom: 6, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 18, paddingTop: 36 },
  profileHeaderIconLeft: { position: "absolute", left: 18, top: 36, zIndex: 2 },
  profileHeaderIconRight: { position: "absolute", right: 18, top: 36, zIndex: 2 },
  profileTitle: { fontWeight: "600", fontSize: 22, textAlign: "center", color: "#222", letterSpacing: 0.2, marginTop: 16, marginBottom: 0 },
  avatarContainer: { position: "relative", marginBottom: 18, alignSelf: "center" },
  avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: "#eee" },
  avatarEditIcon: { position: "absolute", right: 0, bottom: 6, backgroundColor: "#fff", borderRadius: 13, padding: 4, elevation: 2 },
  centeredContainer: { width: "100%", alignItems: "center", justifyContent: "center" },
  infoCard: { width: 340, backgroundColor: "#fff", borderRadius: 18, padding: 18, marginBottom: 18, shadowColor: "#000", shadowOpacity: 0.07, shadowRadius: 5, elevation: 2 },
  infoHeaderRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  infoHeader: { fontWeight: "600", color: "#222", fontSize: 17 },
  infoHeaderEdit: { color: "#888", fontSize: 15, fontWeight: "500" },
  infoRow: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  editRow: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  infoLabel: { marginLeft: 8, color: "#888", fontSize: 15, width: 100 },
  infoValue: { color: "#222", fontSize: 15, marginLeft: 5, flex: 1, flexWrap: "wrap" },
  input: { backgroundColor: "#f1f5f9", borderRadius: 8, padding: 8, fontSize: 15, borderWidth: 1, borderColor: "#e4e4e7", flex: 1, marginLeft: 8 },
  saveBtn: { backgroundColor: "#3762FF", borderRadius: 7, paddingHorizontal: 18, paddingVertical: 8, alignItems: "center", marginTop: 8, alignSelf: "flex-end" },
  logoutBtn: { width: 120, backgroundColor: "#FF4D4F", borderRadius: 15, paddingVertical: 8, alignItems: "center", marginTop: 16, marginBottom: 30, alignSelf: "center" },
  logoutBtnText: { color: "#fff", fontWeight: "bold", fontSize: 15, letterSpacing: 0.5 },
  bottomNav: { position: "absolute", left: 0, right: 0, bottom: 0, height: 70, backgroundColor: "#fff", borderTopLeftRadius: 20, borderTopRightRadius: 20, flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 10, elevation: 15, shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 12 },
  footerNavItemWrap: { flex: 1, alignItems: "center", justifyContent: "center", paddingTop: 7 },
  footerNavLabel: { fontSize: 13, color: "#070707ff", marginTop: 2, fontWeight: "bold" },
  settingsModalBg: { position: "absolute", top: 48, right: 18, zIndex: 99, width: "100%", height: "100%", backgroundColor: "transparent", alignItems: "flex-end" },
  settingsModalContent: { width: 260, backgroundColor: "#fff", borderRadius: 13, padding: 12, marginTop: 0, marginRight: 12, elevation: 12, shadowColor: "#000", shadowOpacity: 0.12, shadowRadius: 8 },
  settingsModalHeaderRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 6 },
  settingsModalTitle: { fontWeight: "bold", fontSize: 15, color: "#3762FF", textAlign: "center", flex: 1 },
  settingsCloseIconBtn: { padding: 2, marginLeft: 8 },
  settingRowPlain: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 12, paddingHorizontal: 6, borderBottomWidth: 1, borderBottomColor: "#eee", backgroundColor: "transparent" },
  pressedRowPlain: { backgroundColor: "rgba(55,98,255,0.03)" },
  settingRowLeft: { flexDirection: "row", alignItems: "center" },
  settingLabel: { marginLeft: 10, fontSize: 14, color: "#222" },
  settingValue: { fontSize: 13, color: "#666" },
  notifRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 10, alignItems: "center", borderRadius: 8, paddingHorizontal: 8, backgroundColor: "#fbfcfe", marginBottom: 8 },
  languageRow: { paddingVertical: 12, paddingHorizontal: 10, borderRadius: 8, backgroundColor: "#f8f9ff", marginBottom: 8, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  languageRowSelected: { backgroundColor: "#3762FF" },
  themeRow: { paddingVertical: 12, paddingHorizontal: 10, borderRadius: 8, backgroundColor: "#f8f9ff", marginBottom: 8, alignItems: "center" },
  modalBg: { flex: 1, backgroundColor: "rgba(34,34,34,0.25)", justifyContent: "center", alignItems: "center" },
  modalContent: { backgroundColor: "#fff", borderRadius: 14, width: "85%", padding: 22, elevation: 5 },
  modalHeaderRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 18 },
  closeIconBtn: { padding: 2, marginLeft: 8 },
  modalTitle: { flex: 1, textAlign: "center", fontWeight: "bold", fontSize: 19, color: "#3762FF" },
  modalBtn: { flexDirection: "row", alignItems: "center", padding: 13, borderRadius: 10, backgroundColor: "#f2f7ff", marginBottom: 10 },
  modalBtnText: { fontSize: 16, color: "#3762FF", marginLeft: 14, fontWeight: "bold" },
  modalInput: { backgroundColor: "#f1f5f9", borderRadius: 8, padding: 10, fontSize: 15, borderWidth: 1, borderColor: "#e4e4e7", marginBottom: 10 },
  notifBellBtn: { marginRight: 15, marginLeft: 2, position: "relative", justifyContent: "center", alignItems: "center", height: 36, width: 36 },
  notifBadge: { position: "absolute", top: 2, right: 0, backgroundColor: "#FF4D4F", borderRadius: 7, minWidth: 14, height: 14, justifyContent: "center", alignItems: "center", zIndex: 3, paddingHorizontal: 2 },
  notifBadgeText: { color: "#fff", fontSize: 10, fontWeight: "bold" },
  walletCardShadow: { borderRadius: 18, backgroundColor: "#fff", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 4, elevation: 2, alignItems: "center", padding: 18 },
  walletCard: { width: 220, height: 140, borderRadius: 20, backgroundColor: "#4F6EF7", padding: 18, justifyContent: "flex-end", alignItems: "flex-start" },
  walletVisa: { color: "#fff", fontWeight: "bold", fontSize: 22, position: "absolute", top: 18, left: 18, letterSpacing: 2 },
  walletCardHolderLabel: { color: "#fff", fontSize: 11, opacity: 0.7, marginBottom: 1 },
  walletCardHolder: { color: "#fff", fontWeight: "600", fontSize: 15, marginBottom: 6 },
  walletDetailsCard: { backgroundColor: "#fff", borderRadius: 18, marginHorizontal: 20, padding: 18, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 4, elevation: 2 },
  walletDetailsTitle: { fontWeight: "700", fontSize: 15, marginBottom: 12, color: "#232323" },
  walletDetailsRow: { flexDirection: "row", justifyContent: "space-between", marginVertical: 2 },
  walletDetailsLabel: { color: "#B7B7B7", fontSize: 13 },
  walletDetailsValue: { color: "#232323", fontWeight: "600", fontSize: 14 },
  walletDetailsValueBold: { fontWeight: "bold", fontSize: 15 },
});