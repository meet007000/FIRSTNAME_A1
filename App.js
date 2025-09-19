import React from 'react';
import { ScrollView, View, Text, Image, StyleSheet, SafeAreaView, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 60) / 2; // Two cards with spacing

const MusicAppHomeScreen = () => {
  // Mock data for playlist items
  const playlistData = [
    { id: 1, title: 'Pop mix', type: 'Playlist User 1' },
    { id: 2, title: 'Hot Hits', type: 'Playlist User 1' },
    { id: 3, title: 'Upload Mix', type: 'Playlist User 1' },
    { id: 4, title: 'Daily Well...', type: 'Playlist User 1' },
    { id: 5, title: 'Hip-Hop C...', type: 'Playlist User 1' },
    { id: 6, title: '80s Hard...', type: 'Playlist User 1' },
  ];

  // Mock data for category items
  const categoryData = [
    { id: 1, title: 'All Music', color: '#FF6B6B' },
    { id: 2, title: 'Podcasts', color: '#4ECDC4' },
    { id: 3, title: 'Audiobooks', color: '#FFD166' },
    { id: 4, title: 'Hot Hits Canada', color: '#06D6A0' },
    { id: 5, title: 'Pop Favourites', color: '#118AB2' },
    { id: 6, title: 'Hip-Hop Central', color: '#073B4C' },
    { id: 7, title: '80s Hard Rock', color: '#EF476F' },
    { id: 8, title: 'All About Country', color: '#7209B7' },
    { id: 9, title: 'Upload mix', color: '#3A86FF' },
    { id: 10, title: 'Daily Wellness', color: '#FB5607' },
    { id: 11, title: 'Release Radar', color: '#8338EC' },
  ];

  // Render a playlist item
  const renderPlaylistItem = (item) => (
    <View key={item.id} style={styles.playlistItem}>
      <Image 
        source={{ uri: 'https://via.placeholder.com/150/1E1E1E/FFFFFF?text=Music' }} 
        style={styles.playlistImage}
      />
      <Text style={styles.playlistTitle}>{item.title}</Text>
      <Text style={styles.playlistType}>{item.type}</Text>
    </View>
  );

  // Render a category item
  const renderCategoryItem = (item) => (
    <View key={item.id} style={[styles.categoryItem, { backgroundColor: item.color }]}>
      <Text style={styles.categoryText}>{item.title}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Status Bar placeholder */}
      <View style={styles.statusBar}>
        <Text style={styles.statusText}>iPhone 16 Pro</Text>
        <Text style={styles.statusText}>iOS 18.0</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Categories Section */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.horizontalScroll}
          contentContainerStyle={styles.horizontalContent}
        >
          {categoryData.map(renderCategoryItem)}
        </ScrollView>

        {/* Recents Section */}
        <Text style={styles.sectionTitle}>Recents</Text>
        
        {/* First row of playlists */}
        <View style={styles.playlistRow}>
          {playlistData.slice(0, 2).map(renderPlaylistItem)}
        </View>
        
        {/* Second row of playlists */}
        <View style={styles.playlistRow}>
          {playlistData.slice(2, 4).map(renderPlaylistItem)}
        </View>
        
        {/* Third row of playlists */}
        <View style={styles.playlistRow}>
          {playlistData.slice(4, 6).map(renderPlaylistItem)}
        </View>

        {/* Audiobooks Section */}
        <Text style={styles.sectionTitle}>Audiobooks for you</Text>
        <View style={styles.playlistRow}>
          <View style={styles.playlistItem}>
            <Image 
              source={{ uri: 'https://via.placeholder.com/150/1E1E1E/FFFFFF?text=Audiobook' }} 
              style={styles.playlistImage}
            />
            <Text style={styles.playlistTitle}>Audiobook 1</Text>
            <Text style={styles.playlistType}>Author Name</Text>
          </View>
          <View style={styles.playlistItem}>
            <Image 
              source={{ uri: 'https://via.placeholder.com/150/1E1E1E/FFFFFF?text=Audiobook' }} 
              style={styles.playlistImage}
            />
            <Text style={styles.playlistTitle}>Audiobook 2</Text>
            <Text style={styles.playlistType}>Author Name</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#000',
  },
  statusText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
  },
  horizontalScroll: {
    marginVertical: 16,
  },
  horizontalContent: {
    paddingRight: 16,
  },
  categoryItem: {
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 100,
    height: 40,
  },
  categoryText: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: 14,
  },
  sectionTitle: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 24,
    marginBottom: 16,
  },
  playlistRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  playlistItem: {
    width: CARD_WIDTH,
  },
  playlistImage: {
    width: '100%',
    height: CARD_WIDTH,
    borderRadius: 8,
    backgroundColor: '#1E1E1E',
  },
  playlistTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 8,
  },
  playlistType: {
    color: '#9E9E9E',
    fontSize: 14,
    marginTop: 4,
  },
});

export default MusicAppHomeScreen;