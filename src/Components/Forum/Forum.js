import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import ForumList from './ForumList';

const initialDiscussions = [
  {
    id: '1',
    title: 'Comment réussir ses examens de mathématiques ?',
    preview: 'Bonjour à tous, j\'aimerais avoir vos conseils et méthodes pour mieux réviser les maths...',
    author: 'Marie K.',
    category: 'Études',
    replies: 24,
    views: 342,
  },
  {
    id: '2',
    title: 'Recherche colocataire pour appartement près du campus',
    preview: 'Salut, je cherche un colocataire sérieux pour partager un F3 à proximité de l\'université...',
    author: 'Thomas D.',
    category: 'Logement',
    replies: 15,
    views: 289,
  },
  {
    id: '3',
    title: 'Stage en informatique - Offres et conseils',
    preview: 'Je suis en Master 1 Informatique et je cherche un stage de 6 mois. Avez-vous des pistes ?',
    author: 'Julien M.',
    category: 'Emploi & Stage',
    replies: 32,
    views: 521,
  },
  {
    id: '4',
    title: 'Club de sport universitaire - Inscriptions ouvertes',
    preview: 'Le club de football de l\'université ouvre les inscriptions pour la nouvelle saison...',
    author: 'Sophie L.',
    category: 'Vie étudiante',
    replies: 8,
    views: 156,
  },
  {
    id: '5',
    title: 'Entraide en programmation Python',
    preview: 'Débutant en Python, je cherche quelqu\'un qui pourrait m\'aider sur les bases...',
    author: 'Alexandre P.',
    category: 'Entraide',
    replies: 19,
    views: 278,
  },
];

export default function Forum() {
  const [searchQuery, setSearchQuery] = useState('');
  const [discussions] = useState(initialDiscussions);

  const filteredDiscussions = discussions.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.preview.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>FORUM ÉTUDIANT</Text>
          <Text style={styles.subtitle}>Échangez avec la communauté</Text>
        </View>
        <TouchableOpacity style={styles.notificationBtn}>
          <Icon name="bell" size={22} color="white" />
          <View style={styles.badge} />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Icon name="search" size={18} color="#94a3b8" />
        <TextInput
          placeholder="Rechercher une discussion..."
          placeholderTextColor="#94a3b8"
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Icon name="x" size={18} color="#94a3b8" />
          </TouchableOpacity>
        )}
      </View>

      {/* Categories */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesScroll}
      >
        <TouchableOpacity style={[styles.category, styles.activeCategory]}>
          <Text style={[styles.categoryText, styles.activeCategoryText]}>Tous</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.category}>
          <Text style={styles.categoryText}>Études</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.category}>
          <Text style={styles.categoryText}>Logement</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.category}>
          <Text style={styles.categoryText}>Emploi</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.category}>
          <Text style={styles.categoryText}>Vie étudiante</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.category}>
          <Text style={styles.categoryText}>Entraide</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* New Discussion Button */}
      <TouchableOpacity style={styles.newDiscussionBtn}>
        <Icon name="plus" size={20} color="white" />
        <Text style={styles.newDiscussionText}>Nouvelle discussion</Text>
      </TouchableOpacity>

      {/* Discussions List */}
      <ForumList discussions={filteredDiscussions} />
      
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
    paddingBottom: 15,
  },
  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: 13,
    marginTop: 4,
  },
  notificationBtn: {
    position: 'relative',
    padding: 8,
  },
  badge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ef4444',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 12,
    marginHorizontal: 20,
    marginTop: 15,
    marginBottom: 15,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    color: 'white',
    fontSize: 14,
  },
  categoriesScroll: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  category: {
    backgroundColor: '#1e293b',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#334155',
  },
  activeCategory: {
    backgroundColor: '#38bdf8',
    borderColor: '#38bdf8',
  },
  categoryText: {
    color: '#94a3b8',
    fontSize: 13,
    fontWeight: '600',
  },
  activeCategoryText: {
    color: 'white',
  },
  newDiscussionBtn: {
    flexDirection: 'row',
    backgroundColor: '#38bdf8',
    padding: 14,
    marginHorizontal: 20,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  newDiscussionText: {
    color: 'white',
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 8,
  },
});
