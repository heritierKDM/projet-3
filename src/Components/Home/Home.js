import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

export default function Home() {
  const quickActions = [
    { id: '1', icon: 'book', label: 'Cours', color: '#38bdf8' },
    { id: '2', icon: 'message-square', label: 'Forum', color: '#a78bfa' },
    { id: '3', icon: 'shopping-bag', label: 'Boutique', color: '#f472b6' },
    { id: '4', icon: 'calendar', label: 'Emploi du temps', color: '#34d399' },
    { id: '5', icon: 'users', label: 'Groupes', color: '#fbbf24' },
    { id: '6', icon: 'file-text', label: 'Ressources', color: '#f87171' },
  ];

  const upcomingEvents = [
    { id: '1', title: 'Examen Mathématiques', date: '15 Jan', time: '09:00', location: 'Amphi A' },
    { id: '2', title: 'Réunion Projet', date: '18 Jan', time: '14:00', location: 'Salle B12' },
    { id: '3', title: 'Atelier CV', date: '20 Jan', time: '16:00', location: 'En ligne' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Bonjour,</Text>
          <Text style={styles.username}>Étudiant</Text>
        </View>
        <TouchableOpacity style={styles.profileBtn}>
          <View style={styles.profileAvatar}>
            <Text style={styles.profileText}>E</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Icon name="check-circle" size={24} color="#34d399" />
          <Text style={styles.statValue}>12</Text>
          <Text style={styles.statLabel}>Cours complétés</Text>
        </View>
        <View style={styles.statCard}>
          <Icon name="award" size={24} color="#fbbf24" />
          <Text style={styles.statValue}>85%</Text>
          <Text style={styles.statLabel}>Moyenne</Text>
        </View>
        <View style={styles.statCard}>
          <Icon name="clock" size={24} color="#38bdf8" />
          <Text style={styles.statValue}>24h</Text>
          <Text style={styles.statLabel}>Temps d'étude</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Accès rapide</Text>
        <View style={styles.grid}>
          {quickActions.map((action) => (
            <TouchableOpacity key={action.id} style={styles.actionCard}>
              <View style={[styles.actionIcon, { backgroundColor: action.color + '20' }]}>
                <Icon name={action.icon} size={24} color={action.color} />
              </View>
              <Text style={styles.actionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Upcoming Events */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Événements à venir</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>Voir tout</Text>
          </TouchableOpacity>
        </View>
        {upcomingEvents.map((event) => (
          <View key={event.id} style={styles.eventCard}>
            <View style={styles.eventDate}>
              <Text style={styles.eventDay}>{event.date.split(' ')[0]}</Text>
              <Text style={styles.eventMonth}>{event.date.split(' ')[1]}</Text>
            </View>
            <View style={styles.eventInfo}>
              <Text style={styles.eventTitle}>{event.title}</Text>
              <View style={styles.eventMeta}>
                <Icon name="clock" size={14} color="#94a3b8" />
                <Text style={styles.eventTime}>{event.time}</Text>
                <Icon name="map-pin" size={14} color="#94a3b8" style={{ marginLeft: 10 }} />
                <Text style={styles.eventLocation}>{event.location}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.eventAction}>
              <Icon name="chevron-right" size={20} color="#94a3b8" />
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* Recent Forum Discussions */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Discussions récentes</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>Voir tout</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.discussionPreview}>
          <View style={styles.discussionDot} />
          <View style={styles.discussionContent}>
            <Text style={styles.discussionTitle}>Comment réussir ses examens ?</Text>
            <Text style={styles.discussionMeta}>Marie K. • Il y a 2h</Text>
          </View>
        </View>
        <View style={styles.discussionPreview}>
          <View style={[styles.discussionDot, { backgroundColor: '#a78bfa' }]} />
          <View style={styles.discussionContent}>
            <Text style={styles.discussionTitle}>Recherche colocataire</Text>
            <Text style={styles.discussionMeta}>Thomas D. • Il y a 5h</Text>
          </View>
        </View>
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  greeting: {
    color: '#94a3b8',
    fontSize: 14,
  },
  username: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  profileBtn: {
    padding: 5,
  },
  profileAvatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#38bdf8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 15,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  statValue: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 8,
  },
  statLabel: {
    color: '#94a3b8',
    fontSize: 11,
    marginTop: 4,
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  seeAll: {
    color: '#38bdf8',
    fontSize: 13,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -5,
  },
  actionCard: {
    width: '33.33%',
    padding: 5,
    alignItems: 'center',
  },
  actionIcon: {
    width: 60,
    height: 60,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionLabel: {
    color: '#94a3b8',
    fontSize: 12,
    textAlign: 'center',
  },
  eventCard: {
    flexDirection: 'row',
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  eventDate: {
    alignItems: 'center',
    marginRight: 15,
  },
  eventDay: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  eventMonth: {
    color: '#94a3b8',
    fontSize: 12,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    color: 'white',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 6,
  },
  eventMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventTime: {
    color: '#94a3b8',
    fontSize: 12,
    marginLeft: 5,
  },
  eventLocation: {
    color: '#94a3b8',
    fontSize: 12,
    marginLeft: 5,
  },
  eventAction: {
    padding: 5,
  },
  discussionPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#334155',
  },
  discussionDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#38bdf8',
    marginRight: 12,
  },
  discussionContent: {
    flex: 1,
  },
  discussionTitle: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  discussionMeta: {
    color: '#94a3b8',
    fontSize: 12,
  },
});
