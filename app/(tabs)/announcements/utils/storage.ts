import AsyncStorage from '@react-native-async-storage/async-storage';
import { Announcement } from '../types';

const ANNOUNCEMENT_KEY = 'announcements_list';

export const saveAnnouncements = async (data: Announcement[]) => {
  try {
    await AsyncStorage.setItem(ANNOUNCEMENT_KEY, JSON.stringify(data));
  } catch (error) {
    console.log('Error saving announcements:', error);
  }
};

export const loadAnnouncements = async (): Promise<Announcement[] | null> => {
  try {
    const json = await AsyncStorage.getItem(ANNOUNCEMENT_KEY);
    return json ? JSON.parse(json) : null;
  } catch (error) {
    console.log('Error loading announcements:', error);
    return null;
  }
};



