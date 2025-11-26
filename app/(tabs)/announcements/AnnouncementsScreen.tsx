import React, { useEffect, useState } from 'react';
import {
  Animated,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';

import AnnouncementCard from './components/AnnouncementCard';
import CreateAnnouncementModal from './components/CreateAnnouncementModal';
import DeleteModal from './components/DeleteModal';
import EditAnnouncementModal from './components/EditAnnouncementModal';
import { ANNOUNCEMENT_COLORS } from './constants';
import { Announcement, AnnouncementFormState, DepartmentsMap } from './types';
import { loadAnnouncements, saveAnnouncements } from './utils/storage';
import { getShadowStyle } from './utils/shadows';

const createEmptyFormState = (): AnnouncementFormState => ({
  title: '',
  content: '',
  priority: false,
  faculty: '',
  department: '',
  batch: '',
  image: null,
});

const SAMPLE_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 1,
    title: 'Guest Lecture: Innovation in Technology',
    content:
      'Join us for an inspiring guest lecture by industry leader Dr. Amanda Foster on the latest innovations in technology and their impact on society...',
    author: 'Faculty Dean',
    time: '3 days ago',
    image: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-30/ss2PYi1B0O.png',
    priority: false,
    faculty: 'Computer Science',
    department: 'Computer Science',
    batch: 'Batch 14',
  },
  {
    id: 2,
    title: 'Important: Midterm Exam Schedule Update',
    content:
      'The midterm examination schedule has been revised due to recent changes. All students are required to check their updated exam dates and venues',
    author: 'Faculty Dean',
    time: '2 hours ago',
    image: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-30/kS9XrAWqoZ.png',
    priority: true,
    faculty: 'Engineering',
    department: 'Electrical Engineering',
    batch: 'Batch 13',
  },
];

const faculties = ['Computer Science', 'Engineering', 'Business', 'Medicine', 'Arts'];

const departments: DepartmentsMap = {
  'Computer Science': ['Computer Science', 'Information Technology', 'Software Engineering'],
  Engineering: ['Electrical Engineering', 'Mechanical Engineering', 'Civil Engineering'],
  Business: ['Business Administration', 'Finance', 'Marketing'],
  Medicine: ['General Medicine', 'Dentistry', 'Pharmacy'],
  Arts: ['English Literature', 'History', 'Psychology'],
};

const batches = ['Batch 12', 'Batch 13', 'Batch 14', 'Batch 15', 'Batch 16'];

const profileImages = {
  facultyDean: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-30/ss2PYi1B0O.png',
  user: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-30/kS9XrAWqoZ.png',
};

export default function AnnouncementsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [announcements, setAnnouncements] = useState<Announcement[]>(SAMPLE_ANNOUNCEMENTS);
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [editingAnnouncementId, setEditingAnnouncementId] = useState<number | null>(null);
  const [newAnnouncement, setNewAnnouncement] = useState<AnnouncementFormState>(createEmptyFormState());
  const [editAnnouncement, setEditAnnouncement] = useState<AnnouncementFormState>(createEmptyFormState());

  const fadeAnim = useState(new Animated.Value(0))[0];
  const slideAnim = useState(new Animated.Value(30))[0];

  useEffect(() => {
    (async () => {
      const stored = await loadAnnouncements();
      if (stored) {
        setAnnouncements(stored);
      }
    })();

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  useEffect(() => {
    saveAnnouncements(announcements);
  }, [announcements]);

  const filteredAnnouncements = announcements.filter(
    (announcement) =>
      announcement.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      announcement.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const updateNewAnnouncement = (updates: Partial<AnnouncementFormState>) =>
    setNewAnnouncement((prev) => ({ ...prev, ...updates }));

  const updateEditAnnouncement = (updates: Partial<AnnouncementFormState>) =>
    setEditAnnouncement((prev) => ({ ...prev, ...updates }));

  const handleImagePick = async (mode: 'create' | 'edit') => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.status !== 'granted') {
      Alert.alert('Permission Denied', 'Permission to access media library is required!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled && result.assets?.length) {
      const assetUri = result.assets[0].uri;
      if (mode === 'edit') {
        updateEditAnnouncement({ image: assetUri });
      } else {
        updateNewAnnouncement({ image: assetUri });
      }
    }
  };

  const handleCreateAnnouncement = () => {
    if (!newAnnouncement.title || !newAnnouncement.content) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const announcement: Announcement = {
      id: announcements.length + 1,
      title: newAnnouncement.title,
      content: newAnnouncement.content,
      author: 'Faculty Dean',
      time: 'Just now',
      priority: newAnnouncement.priority,
      image: newAnnouncement.image,
      faculty: newAnnouncement.faculty,
      department: newAnnouncement.department,
      batch: newAnnouncement.batch,
      createdAt: new Date(),
    };

    setAnnouncements([announcement, ...announcements]);
    setCreateModalVisible(false);
    setNewAnnouncement(createEmptyFormState());
    Alert.alert('Success', 'Announcement published successfully!');
  };

  const handleEdit = (announcement: Announcement) => {
    setEditingAnnouncementId(announcement.id);
    setEditAnnouncement({
      title: announcement.title,
      content: announcement.content,
      priority: announcement.priority,
      faculty: announcement.faculty,
      department: announcement.department,
      batch: announcement.batch,
      image: announcement.image || null,
    });
    setEditModalVisible(true);
  };

  const handleSaveEdit = () => {
    if (!editingAnnouncementId) {
      return;
    }

    if (!editAnnouncement.title || !editAnnouncement.content) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setAnnouncements((prev) =>
      prev.map((item) =>
        item.id === editingAnnouncementId
          ? {
              ...item,
              title: editAnnouncement.title,
              content: editAnnouncement.content,
              priority: editAnnouncement.priority,
              image: editAnnouncement.image,
              faculty: editAnnouncement.faculty,
              department: editAnnouncement.department,
              batch: editAnnouncement.batch,
            }
          : item
      )
    );

    setEditModalVisible(false);
    setEditAnnouncement(createEmptyFormState());
    setEditingAnnouncementId(null);
    Alert.alert('Success', 'Announcement updated successfully!');
  };

  const handleDelete = (announcement: Announcement) => {
    setSelectedAnnouncement(announcement);
    setDeleteModalVisible(true);
  };

  const confirmDelete = () => {
    if (!selectedAnnouncement) {
      return;
    }

    setAnnouncements((prev) => prev.filter((item) => item.id !== selectedAnnouncement.id));
    setDeleteModalVisible(false);
    setSelectedAnnouncement(null);
    Alert.alert('Success', 'Announcement deleted successfully!');
  };

  const handleCancelCreate = () => {
    setCreateModalVisible(false);
    setNewAnnouncement(createEmptyFormState());
  };

  const handleCancelEdit = () => {
    setEditModalVisible(false);
    setEditAnnouncement(createEmptyFormState());
    setEditingAnnouncementId(null);
  };

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.header,
          getShadowStyle(4),
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <TouchableOpacity onPress={() => setCreateModalVisible(true)} style={styles.createButton}>
          <LinearGradient colors={[ANNOUNCEMENT_COLORS.primary, ANNOUNCEMENT_COLORS.primaryLight]} style={styles.createButtonGradient}>
            <Icon name="add" size={24} color="#ffffff" />
          </LinearGradient>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Announcements</Text>
        <TouchableOpacity style={styles.profileButton}>
          <LinearGradient colors={[ANNOUNCEMENT_COLORS.primary, ANNOUNCEMENT_COLORS.primaryLight]} style={styles.profileGradient}>
            <Image source={{ uri: profileImages.user }} style={styles.profileImage} />
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>

      <Animated.View
        style={[
          styles.searchSection,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <View style={[styles.searchContainer, getShadowStyle(3)]}>
          <Icon name="search" size={20} color={ANNOUNCEMENT_COLORS.textTertiary} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search announcements..."
            placeholderTextColor={ANNOUNCEMENT_COLORS.textLight}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity style={styles.filterButton}>
            <Icon name="tune" size={20} color={ANNOUNCEMENT_COLORS.textTertiary} />
          </TouchableOpacity>
        </View>
      </Animated.View>

      <ScrollView
        style={styles.announcementsList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.announcementsContent}
      >
        {filteredAnnouncements.map((item, index) => (
          <AnnouncementCard
            key={item.id}
            announcement={item}
            index={index}
            fadeAnim={fadeAnim}
            slideAnim={slideAnim}
            onEdit={handleEdit}
            onDelete={handleDelete}
            avatarUri={profileImages.facultyDean}
          />
        ))}
      </ScrollView>

      <CreateAnnouncementModal
        visible={createModalVisible}
        announcement={newAnnouncement}
        faculties={faculties}
        departments={departments}
        batches={batches}
        onChange={updateNewAnnouncement}
        onSubmit={handleCreateAnnouncement}
        onClose={handleCancelCreate}
        onImagePick={() => handleImagePick('create')}
      />

      <EditAnnouncementModal
        visible={editModalVisible}
        announcement={editAnnouncement}
        faculties={faculties}
        departments={departments}
        batches={batches}
        onChange={updateEditAnnouncement}
        onSubmit={handleSaveEdit}
        onClose={handleCancelEdit}
        onImagePick={() => handleImagePick('edit')}
      />

      <DeleteModal visible={deleteModalVisible} onConfirm={confirmDelete} onCancel={() => setDeleteModalVisible(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
    backgroundColor: ANNOUNCEMENT_COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: ANNOUNCEMENT_COLORS.cardBackground,
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: 40,
    borderBottomWidth: 1,
    borderBottomColor: ANNOUNCEMENT_COLORS.border,
  },
  createButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    overflow: 'hidden',
  },
  createButtonGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: ANNOUNCEMENT_COLORS.textPrimary,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
  },
  profileGradient: {
    width: '100%',
    height: '100%',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  searchSection: {
    backgroundColor: ANNOUNCEMENT_COLORS.cardBackground,
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: ANNOUNCEMENT_COLORS.border,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ANNOUNCEMENT_COLORS.background,
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 50,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: ANNOUNCEMENT_COLORS.textPrimary,
  },
  filterButton: {
    padding: 4,
  },
  announcementsList: {
    flex: 1,
  },
  announcementsContent: {
    padding: 20,
  },
});

