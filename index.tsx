import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Animated,
  Easing,
} from 'react-native';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 60) / 2;

export default function MusicApp() {
  const [nowPlaying, setNowPlaying] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const scaleAnim = new Animated.Value(1);

  // Mock data for playlist items
  const playlistData = [
    { id: 1, title: 'Pop mix', type: 'Playlist User 1', icon: '🎵' },
    { id: 2, title: 'Hot Hits', type: 'Playlist User 1', icon: '🔥' },
    { id: 3, title: 'Upload Mix', type: 'Playlist User 1', icon: '📤' },
    { id: 4, title: 'Daily Well...', type: 'Playlist User 1', icon: '❤️' },
    { id: 5, title: 'Hip-Hop C...', type: 'Playlist User 1', icon: '🎤' },
    { id: 6, title: '80s Hard...', type: 'Playlist User 1', icon: '🎸' },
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

  const handlePressIn = () => {
    Animated.timing(scaleAnim, {
      toValue: 0.95,
      duration: 150,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 150,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start();
  };

  const playItem = (title: string) => {
    setNowPlaying(title);
    setIsPlaying(true);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  // Render a playlist item
  const renderPlaylistItem = (item: any) => (
    <TouchableWithoutFeedback
      key={item.id}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={() => playItem(item.title)}
    >
      <Animated.View style={[styles.playlistItem, { transform: [{ scale: scaleAnim }] }]}>
        <View style={styles.imagePlaceholder}>
          <Text style={styles.icon}>{item.icon}</Text>
        </View>
        <Text style={styles.playlistTitle}>{item.title}</Text>
        <Text style={styles.playlistType}>{item.type}</Text>
      </Animated.View>
    </TouchableWithoutFeedback>
  );

  // Render a category item
  const renderCategoryItem = (item: any) => (
    <TouchableWithoutFeedback
      key={item.id}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <Animated.View style={[styles.categoryItem, { backgroundColor: item.color }, { transform: [{ scale: scaleAnim }] }]}>
        <Text style={styles.categoryText}>{item.title}</Text>
      </Animated.View>
    </TouchableWithoutFeedback>
  );

  return (
    <View style={styles.container}>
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
          <TouchableWithoutFeedback
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={() => playItem('Audiobook 1')}
          >
            <Animated.View style={[styles.playlistItem, { transform: [{ scale: scaleAnim }] }]}>
              <View style={styles.imagePlaceholder}>
                <Text style={styles.icon}>📚</Text>
              </View>
              <Text style={styles.playlistTitle}>Audiobook 1</Text>
              <Text style={styles.playlistType}>Author Name</Text>
            </Animated.View>
          </TouchableWithoutFeedback>
          <TouchableWithoutFeedback
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={() => playItem('Audiobook 2')}
          >
            <Animated.View style={[styles.playlistItem, { transform: [{ scale: scaleAnim }] }]}>
              <View style={styles.imagePlaceholder}>
                <Text style={styles.icon}>🎧</Text>
              </View>
              <Text style={styles.playlistTitle}>Audiobook 2</Text>
              <Text style={styles.playlistType}>Author Name</Text>
            </Animated.View>
          </TouchableWithoutFeedback>
        </View>
      </ScrollView>

      {/* Now Playing Bar */}
      {nowPlaying && (
        <View style={styles.nowPlaying}>
          <View style={styles.nowPlayingInfo}>
            <View style={styles.nowPlayingImage} />
            <View>
              <Text style={styles.nowPlayingTitle}>{nowPlaying}</Text>
              <Text style={styles.nowPlayingSubtitle}>Now Playing</Text>
            </View>
          </View>
          <View style={styles.nowPlayingControls}>
            <TouchableOpacity onPress={togglePlayPause}>
              <Text style={styles.controlIcon}>{isPlaying ? '⏸' : '▶'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#000',
    borderBottomWidth: 1,
    borderBottomColor: '#222',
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
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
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
    fontSize: 24,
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
    backgroundColor: '#1c1c1e',
    borderRadius: 12,
    padding: 15,
  },
  imagePlaceholder: {
    width: '100%',
    height: CARD_WIDTH,
    borderRadius: 8,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  icon: {
    fontSize: 36,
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
  nowPlaying: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#1c1c1e',
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  nowPlayingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  nowPlayingImage: {
    width: 50,
    height: 50,
    backgroundColor: '#FF6B6B',
    borderRadius: 8,
    marginRight: 15,
  },
  nowPlayingTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  nowPlayingSubtitle: {
    color: '#9E9E9E',
    fontSize: 14,
  },
  nowPlayingControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  controlIcon: {
    fontSize: 24,
    color: '#FFF',
    marginHorizontal: 10,
  },
});