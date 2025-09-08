import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.bg}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Top Section */}
        <View style={styles.topRow}>
          <View style={styles.avatarNameRow}>
            <Image source={require('../../assets/2.jpg')} style={styles.avatar} />
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.welcome}>Welcome Back!</Text>
              <Text style={styles.name}>Jonathan Cuody</Text>
            </View>
          </View>
          <TouchableOpacity>
            <Ionicons name="notifications-outline" size={22} color="#888" />
          </TouchableOpacity>
        </View>

        {/* Card Section */}
        <View style={styles.cardBox}>
          <View style={styles.cardRow}>
            <Text style={styles.cardAmount}>$15,7800</Text>
            <Ionicons name="ellipsis-horizontal" size={22} color="#fff" />
          </View>
          <Text style={styles.cardNumber}>**** 1810</Text>
          <View style={styles.cardBottomRow}>
            <Text style={styles.cardDate}>10/24</Text>
            <Text style={styles.cardVisa}>VISA</Text>
          </View>
        </View>

        {/* Main Actions */}
        <View style={styles.actionsRow}>
          <ActionIcon label="Send" name="paper-plane-outline" />
          <ActionIcon label="Request" name="download-outline" />
          <ActionIcon label="Top Up" name="add-circle-outline" />
          <ActionIcon label="More" name="grid-outline" />
        </View>

        {/* Send Again Section */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Send Again</Text>
            <TouchableOpacity>
              <Text style={styles.sectionSeeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.circleRow}>
            <SendUser name="Robert" image={require('../../assets/2.jpg')} />
            <SendUser name="Russ" image={require('../../assets/2.jpg')} />
            <SendUser name="Kyle" image={require('../../assets/2.jpg')} />
            <SendUser name="Mike" image={require('../../assets/2.jpg')} />
          </View>
        </View>

        {/* Recent Transactions */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Transactions</Text>
            <TouchableOpacity>
              <Text style={styles.sectionSeeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.transactionRow}>
            <Image source={require('../../assets/2.jpg')} style={styles.transAvatar} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.transName}>Jenny Wilson</Text>
              <Text style={styles.transSub}>Today, 12:30 PM</Text>
            </View>
            <Text style={styles.transAmount}>-$190</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <NavIcon name="home-outline" label="Home" active={true} onPress={() => navigation.replace('Home')} />
        <NavIcon name="analytics-outline" label="Analytics" active={false} onPress={() => navigation.replace('Analytics')} />
        <NavIcon name="card-outline" label="Card" active={false} onPress={() => navigation.replace('Card')} />
        <NavIcon name="person-outline" label="Profile" active={false} onPress={() => navigation.replace('Profile')} />
      </View>
    </View>
  );
}

// Action Icon Component
function ActionIcon({ label, name, onPress }) {
  return (
    <TouchableOpacity style={styles.actionIcon} onPress={onPress}>
      <View style={styles.actionCircle}>
        <Ionicons name={name} size={24} color="#3762FF" />
      </View>
      <Text style={styles.actionLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

// Send Again User
function SendUser({ name, image }) {
  return (
    <View style={{ alignItems: 'center', marginHorizontal: 8 }}>
      <Image source={image} style={styles.circleAvatar} />
      <Text style={styles.circleLabel}>{name}</Text>
    </View>
  );
}

// Bottom Nav Icon
function NavIcon({ name, label, active, onPress }) {
  return (
    <TouchableOpacity style={styles.navItem} onPress={onPress}>
      <Ionicons name={name} size={28} color={active ? "#3762FF" : "#bbb"} />
      <Text style={[styles.navLabel, active && { color: "#3762FF", fontWeight: 'bold' }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: '#f6f8fc',
    position: 'relative',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 38,
    marginBottom: 8,
    marginHorizontal: 24,
  },
  avatarNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#ddd',
  },
  welcome: {
    fontSize: 14,
    color: '#888',
    fontWeight: '500',
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#222',
  },
  cardBox: {
    backgroundColor: '#3762FF',
    borderRadius: 18,
    padding: 28,
    marginHorizontal: 24,
    marginTop: 10,
    marginBottom: 20,
    elevation: 2,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardAmount: {
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  cardNumber: {
    fontSize: 16,
    color: '#fff',
    marginTop: 6,
    marginBottom: 12,
    fontWeight: '600',
    letterSpacing: 2,
  },
  cardBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardDate: {
    fontSize: 15,
    color: '#fff',
    fontWeight: '500',
  },
  cardVisa: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 24,
    marginBottom: 24,
    marginTop: 5,
  },
  actionIcon: {
    alignItems: 'center',
    flex: 1,
  },
  actionCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#eaf0fe',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  actionLabel: {
    fontSize: 13,
    color: '#222',
    fontWeight: '500',
  },
  sectionCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginHorizontal: 24,
    marginBottom: 18,
    paddingHorizontal: 18,
    paddingVertical: 16,
    elevation: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 15,
    color: '#222',
  },
  sectionSeeAll: {
    fontSize: 13,
    color: '#3762FF',
    fontWeight: 'bold',
  },
  circleRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: 6,
  },
  circleAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#eee',
    marginBottom: 4,
  },
  circleLabel: {
    fontSize: 13,
    color: '#222',
    fontWeight: '500',
    textAlign: 'center',
  },
  transactionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 4,
  },
  transAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#eee',
  },
  transName: {
    fontWeight: 'bold',
    fontSize: 15,
    color: '#222',
  },
  transSub: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
  transAmount: {
    fontWeight: 'bold',
    fontSize: 15,
    color: '#FF4D4F',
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