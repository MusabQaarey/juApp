import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { Announcement } from '../types';
import { ANNOUNCEMENT_COLORS } from '../constants';
import { getCardShadowStyle } from '../utils/shadows';

type AnnouncementCardProps = {
  announcement: Announcement;
  index: number;
  fadeAnim: Animated.Value;
  slideAnim: Animated.Value;
  onEdit: (announcement: Announcement) => void;
  onDelete: (announcement: Announcement) => void;
  avatarUri: string;
};

const AnnouncementCard = ({
  announcement,
  index,
  fadeAnim,
  slideAnim,
  onEdit,
  onDelete,
  avatarUri,
}: AnnouncementCardProps) => (
  <Animated.View
    style={[
      styles.announcementCard,
      announcement.priority && styles.priorityCard,
      getCardShadowStyle(announcement.priority ? 'danger' : 'primary'),
      {
        opacity: fadeAnim,
        transform: [
          {
            translateY: slideAnim.interpolate({
              inputRange: [0, 30],
              outputRange: [0, 30 - index * 5],
            }),
          },
        ],
      },
    ]}
  >
    <LinearGradient colors={['rgba(238,242,255,0.9)', 'rgba(250,245,255,0.9)']} style={styles.cardBackground} />

    <View style={styles.cardHeader}>
      <View style={styles.authorInfo}>
        <View style={styles.avatar}>
          <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
        </View>
        <View style={styles.authorDetails}>
          <Text style={styles.authorName}>{announcement.author}</Text>
          <Text style={styles.timeText}>{announcement.time}</Text>
        </View>
      </View>
      <View style={styles.actionButtons}>
        <TouchableOpacity onPress={() => onEdit(announcement)} style={styles.actionButton}>
          <MaterialCommunityIcons name="square-edit-outline" size={22} color={ANNOUNCEMENT_COLORS.primary} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(announcement)} style={styles.actionButton}>
          <MaterialCommunityIcons name="trash-can" size={22} color={ANNOUNCEMENT_COLORS.danger} />
        </TouchableOpacity>
      </View>
    </View>

    <Text style={styles.announcementTitle}>{announcement.title}</Text>
    <Text style={styles.announcementContent}>{announcement.content}</Text>

    {!!announcement.image && (
      <View style={styles.imageContainer}>
        <Image source={{ uri: announcement.image }} style={styles.announcementImage} />
      </View>
    )}

    <View style={styles.audienceInfo}>
      <Text style={styles.audienceText}>
        {announcement.faculty} → {announcement.department} → {announcement.batch}
      </Text>
    </View>

    {announcement.priority && (
      <View style={styles.priorityBadge}>
        <LinearGradient colors={[ANNOUNCEMENT_COLORS.danger, '#ef4444']} style={styles.priorityGradient}>
          <Text style={styles.priorityText}>High Priority</Text>
        </LinearGradient>
      </View>
    )}
  </Animated.View>
);

const styles = StyleSheet.create({
  announcementCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    overflow: 'hidden',
  },
  priorityCard: {
    borderLeftWidth: 4,
    borderLeftColor: ANNOUNCEMENT_COLORS.danger,
  },
  cardBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  authorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: ANNOUNCEMENT_COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 22,
  },
  authorDetails: {
    flex: 1,
  },
  authorName: {
    fontSize: 16,
    fontWeight: '600',
    color: ANNOUNCEMENT_COLORS.textPrimary,
    marginBottom: 4,
  },
  timeText: {
    fontSize: 14,
    color: ANNOUNCEMENT_COLORS.textTertiary,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    padding: 8,
    marginLeft: 8,
  },
  announcementTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: ANNOUNCEMENT_COLORS.textPrimary,
    marginBottom: 12,
    lineHeight: 24,
  },
  announcementContent: {
    fontSize: 16,
    color: ANNOUNCEMENT_COLORS.textSecondary,
    lineHeight: 22,
    marginBottom: 16,
  },
  imageContainer: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
  },
  announcementImage: {
    width: '100%',
    height: 200,
    borderRadius: 16,
  },
  audienceInfo: {
    backgroundColor: 'rgba(248,249,250,0.8)',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  audienceText: {
    fontSize: 14,
    color: ANNOUNCEMENT_COLORS.textTertiary,
    fontStyle: 'italic',
  },
  priorityBadge: {
    alignSelf: 'flex-start',
    borderRadius: 8,
    overflow: 'hidden',
  },
  priorityGradient: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  priorityText: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '600',
  },
});

export default AnnouncementCard;

