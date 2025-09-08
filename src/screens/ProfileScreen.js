import React from 'react';
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Text } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen({ navigation }) {
  return (
    <View style={styles.bg}>
      {/* Top Back Arrow */}
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={26} color="#222" />
      </TouchableOpacity>
      <Text style={styles.header}>Profile</Text>

      {/* Avatar */}
      <View style={styles.avatarWrap}>
        <Image
          source={require('../../assets/2.jpg')}
          style={styles.avatar}
        />
      </View>
      {/* Name & Email */}
      <Text style={styles.name}>Jonathan Cuody</Text>
      <Text style={styles.email}>jonathancuo@mail.com</Text>

      {/* Blue Info Card */}
      <View style={styles.infoCard}>
        <View style={styles.infoLeft}>
          <Text style={styles.infoLabel}>BankID Name</Text>
          <Text style={styles.infoLabel}>Account Number</Text>
          <Text style={styles.infoLabel}>Status</Text>
        </View>
        <View style={styles.infoRight}>
          <Text style={styles.infoValue}>jonathancuody_</Text>
          <Text style={styles.accountValue}>**** 2568 6967 ****</Text>
          <Text style={styles.status}>Active</Text>
        </View>
      </View>

      {/* Menu Items */}
      <View style={styles.menuCard}>
        <MenuItem label="Edit Profile" />
        <MenuItem label="Transactions History" />
        <MenuItem label="Notifications Settings" />
        <MenuItem label="Contact Us" />
        <MenuItem label="Help & FAQ's" />
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <NavIcon name="home-outline" label="Home" active={false} onPress={() => navigation.replace('Home')} />
        <NavIcon name="analytics-outline" label="Analytics" active={false} />
        <NavIcon name="card-outline" label="Card" active={false} />
        <NavIcon name="person-outline" label="Profile" active={true} onPress={() => navigation.replace('Profile')} />
      </View>
    </View>
  );
}

// Menu Item Component
function MenuItem({ label }) {
  return (
    <TouchableOpacity style={styles.menuRow}>
      <Text style={styles.menuLabel}>{label}</Text>
      <Ionicons name="chevron-forward-outline" size={22} color="#bbb" />
    </TouchableOpacity>
  );
}

// Navigation Icon Component
function NavIcon({ name, label, active, onPress }) {
  return (
    <TouchableOpacity style={styles.navItem} onPress={onPress}>
      <Ionicons name={name} size={28} color={active ? "#2563eb" : "#888"} />
      {label ? <Text style={[styles.navLabel, active && { color: "#2563eb", fontWeight: 'bold' }]}>{label}</Text> : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: '#f6f8fc',
    alignItems: 'center',
    paddingTop: 26,
    position: 'relative',
  },
  backBtn: {
    position: 'absolute',
    left: 18,
    top: 34,
    zIndex: 2,
  },
  header: {
    fontWeight: 'bold',
    fontSize: 22,
    marginTop: 20,
    marginBottom: 14,
    alignSelf: 'center',
    color: '#222',
    letterSpacing: 0.5,
  },
  avatarWrap: {
    marginTop: 0,
    marginBottom: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#ddd',
  },
  name: {
    fontWeight: 'bold',
    fontSize: 19,
    color: '#222',
    marginTop: 8,
    textAlign: 'center',
  },
  email: {
    color: '#9ca3af',
    fontSize: 15,
    marginBottom: 20,
    textAlign: 'center',
  },
  infoCard: {
    width: '88%',
    backgroundColor: '#3762FF',
    borderRadius: 16,
    minHeight: 85,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  infoLeft: {
    flex: 1,
    justifyContent: 'center',
  },
  infoLabel: {
    color: '#fff',
    fontWeight: '500',
    fontSize: 16,
    marginBottom: 8,
  },
  infoRight: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    flex: 1,
  },
  infoValue: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 8,
  },
  accountValue: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 8,
  },
  status: {
    color: '#fff',
    backgroundColor: '#07f89b',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 2,
    fontWeight: 'bold',
    fontSize: 14,
    overflow: 'hidden',
    textAlign: 'center',
  },
  menuCard: {
    width: '88%',
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 22,
    elevation: 1,
    paddingVertical: 5,
  },
  menuRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderBottomColor: '#f1f5f9',
    borderBottomWidth: 1,
  },
  menuLabel: {
    fontSize: 16,
    color: '#222',
  },
  bottomNav: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 68,
    backgroundColor: '#fff',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    elevation: 8,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  navLabel: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
});