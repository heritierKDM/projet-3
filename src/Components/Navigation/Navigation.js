import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import Home from '../Home/Home';
import Forum from '../Forum/Forum';
import Market from '../Market/Market';

export default function Navigation() {
  const [activeTab, setActiveTab] = useState('home');

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <Home />;
      case 'forum':
        return <Forum />;
      case 'market':
        return <Market />;
      default:
        return <Home />;
    }
  };

  return (
    <View style={styles.container}>
      {/* Main Content */}
      <View style={styles.content}>
        {renderScreen()}
      </View>

      {/* Bottom Navigation Bar */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={styles.tab}
          onPress={() => setActiveTab('home')}
          activeOpacity={0.7}
        >
          <Icon
            name="home"
            size={24}
            color={activeTab === 'home' ? '#38bdf8' : '#64748b'}
          />
          <Text
            style={[
              styles.tabLabel,
              { color: activeTab === 'home' ? '#38bdf8' : '#64748b' },
            ]}
          >
            Accueil
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tab}
          onPress={() => setActiveTab('forum')}
          activeOpacity={0.7}
        >
          <Icon
            name="message-square"
            size={24}
            color={activeTab === 'forum' ? '#38bdf8' : '#64748b'}
          />
          <Text
            style={[
              styles.tabLabel,
              { color: activeTab === 'forum' ? '#38bdf8' : '#64748b' },
            ]}
          >
            Forum
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tab}
          onPress={() => setActiveTab('market')}
          activeOpacity={0.7}
        >
          <Icon
            name="shopping-bag"
            size={24}
            color={activeTab === 'market' ? '#38bdf8' : '#64748b'}
          />
          <Text
            style={[
              styles.tabLabel,
              { color: activeTab === 'market' ? '#38bdf8' : '#64748b' },
            ]}
          >
            Boutique
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tab}
          onPress={() => setActiveTab('profile')}
          activeOpacity={0.7}
        >
          <Icon
            name="user"
            size={24}
            color={activeTab === 'profile' ? '#38bdf8' : '#64748b'}
          />
          <Text
            style={[
              styles.tabLabel,
              { color: activeTab === 'profile' ? '#38bdf8' : '#64748b' },
            ]}
          >
            Profil
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  content: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#1e293b',
    borderTopWidth: 1,
    borderTopColor: '#334155',
    paddingBottom: 20,
    paddingTop: 10,
    paddingHorizontal: 10,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  tabLabel: {
    fontSize: 11,
    marginTop: 4,
    fontWeight: '500',
  },
});
