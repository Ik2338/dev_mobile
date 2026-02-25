import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StatusBar, SafeAreaView,
} from 'react-native';
import dashboardStyles from '../styles/dashboardStyles';
import COLORS          from '../styles/colors';
import RoomCard        from '../components/RoomCard';
import LiveBadge       from '../components/LiveBadge';
import LocationBadge   from '../components/LocationBadge';
import BottomTabBar    from '../components/BottomTabBar';

const MY_ROOM = { name: 'Downtown Core', zone: 'District 1', users: 47, msgs: 312 };
const NEARBY  = [
  { id: 2, name: 'Westside Market', zone: 'District 4', users: 23,  msgs: 89,   distance: '1.1km', color: COLORS.green  },
  { id: 3, name: 'Campus North',   zone: 'University',  users: 134, msgs: 1204, distance: '2.4km', color: COLORS.purple },
  { id: 4, name: 'Harbor Front',   zone: 'Docks',       users: 18,  msgs: 56,   distance: '3.8km', color: COLORS.orange },
];

export default function DashboardScreen({ onLogout }) {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <SafeAreaView style={dashboardStyles.safe}>
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={dashboardStyles.header}>
        <View>
          <Text style={dashboardStyles.headerTag}>NEARBY CHAT</Text>
          <Text style={dashboardStyles.headerTitle}>Chat Rooms</Text>
        </View>
        <View style={dashboardStyles.headerRight}>
          <View style={dashboardStyles.iconBtn}>
            <Text style={{ fontSize: 16 }}>🔔</Text>
          </View>
          <View style={dashboardStyles.avatarBtn}>
            <Text style={dashboardStyles.avatarText}>JD</Text>
          </View>
        </View>
      </View>

      {/* LOCATION BADGE */}
      <View style={dashboardStyles.locationRow}>
        <LocationBadge roomName={MY_ROOM.name} zone={MY_ROOM.zone} />
      </View>

      {/* SCROLL */}
      <ScrollView
        style={dashboardStyles.scroll}
        contentContainerStyle={dashboardStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* HOME */}
        {activeTab === 'home' && (
          <>
            <View style={dashboardStyles.activeCard}>
              <View style={dashboardStyles.activeCardHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={dashboardStyles.activeCardTag}>CURRENT ROOM</Text>
                  <Text style={dashboardStyles.activeCardName}>{MY_ROOM.name}</Text>
                  <Text style={dashboardStyles.activeCardMeta}>
                    {MY_ROOM.users} people nearby · {MY_ROOM.msgs} messages
                  </Text>
                </View>
                <LiveBadge />
              </View>
              <View style={dashboardStyles.statsRow}>
                <View style={dashboardStyles.statItem}>
                  <Text style={[dashboardStyles.statVal, { color: COLORS.accent }]}>{MY_ROOM.users}</Text>
                  <Text style={dashboardStyles.statLabel}>Online</Text>
                </View>
                <View style={dashboardStyles.statDivider} />
                <View style={dashboardStyles.statItem}>
                  <Text style={dashboardStyles.statVal}>{MY_ROOM.msgs}</Text>
                  <Text style={dashboardStyles.statLabel}>Messages</Text>
                </View>
                <View style={dashboardStyles.statDivider} />
                <View style={dashboardStyles.statItem}>
                  <Text style={[dashboardStyles.statVal, { color: COLORS.green }]}>0.2</Text>
                  <Text style={dashboardStyles.statLabel}>km away</Text>
                </View>
              </View>
            </View>

            <Text style={dashboardStyles.sectionTitle}>NEARBY ROOMS</Text>
            {NEARBY.map(room => <RoomCard key={room.id} room={room} />)}
          </>
        )}

        {/* MAP */}
        {activeTab === 'map' && (
          <View style={dashboardStyles.placeholder}>
            <Text style={{ fontSize: 52 }}>🗺️</Text>
            <Text style={dashboardStyles.placeholderTitle}>Map View</Text>
            <Text style={dashboardStyles.placeholderSub}>Coming soon</Text>
          </View>
        )}

        {/* PROFILE */}
        {activeTab === 'profile' && (
          <View style={dashboardStyles.profileWrap}>
            <View style={dashboardStyles.profileAvatar}>
              <Text style={dashboardStyles.profileAvatarText}>JD</Text>
            </View>
            <Text style={dashboardStyles.profileName}>John Doe</Text>
            <Text style={dashboardStyles.profileSub}>@johndoe · Member since 2024</Text>
            <View style={dashboardStyles.profileStats}>
              {[['128', 'Messages'], ['12', 'Zones'], ['4', 'Rooms']].map(([val, lbl]) => (
                <View key={lbl} style={dashboardStyles.profileStat}>
                  <Text style={dashboardStyles.profileStatVal}>{val}</Text>
                  <Text style={dashboardStyles.profileStatLbl}>{lbl}</Text>
                </View>
              ))}
            </View>
            <TouchableOpacity style={dashboardStyles.logoutBtn} onPress={onLogout} activeOpacity={0.8}>
              <Text style={dashboardStyles.logoutText}>Sign Out</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={{ height: 24 }} />
      </ScrollView>

      {/* BOTTOM TAB BAR */}
      <BottomTabBar activeTab={activeTab} onPress={setActiveTab} />

    </SafeAreaView>
  );
}