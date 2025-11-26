import React, { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Image,
  Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons as Icon } from '@expo/vector-icons';

import { ANNOUNCEMENT_COLORS } from '../constants';
import { AnnouncementFormState, DepartmentsMap } from '../types';
import { getCardShadowStyle, getShadowStyle } from '../utils/shadows';
import DropdownComponent from './DropdownComponent';

export type AnnouncementModalBaseProps = {
  visible: boolean;
  announcement: AnnouncementFormState;
  faculties: string[];
  departments: DepartmentsMap;
  batches: string[];
  onChange: (updates: Partial<AnnouncementFormState>) => void;
  onSubmit: () => void;
  onClose: () => void;
  onImagePick: () => void;
  title: string;
  submitLabel: string;
  imageLabel: string;
  imageCta: string;
};

type CreateAnnouncementModalProps = Omit<
  AnnouncementModalBaseProps,
  'title' | 'submitLabel' | 'imageLabel' | 'imageCta'
>;

const AnnouncementModalBase = ({
  visible,
  announcement,
  faculties,
  departments,
  batches,
  onChange,
  onSubmit,
  onClose,
  onImagePick,
  title,
  submitLabel,
  imageLabel,
  imageCta,
}: AnnouncementModalBaseProps) => {
  const [facultyDropdownVisible, setFacultyDropdownVisible] = useState(false);
  const [departmentDropdownVisible, setDepartmentDropdownVisible] = useState(false);
  const [batchDropdownVisible, setBatchDropdownVisible] = useState(false);

  useEffect(() => {
    if (!visible) {
      setFacultyDropdownVisible(false);
      setDepartmentDropdownVisible(false);
      setBatchDropdownVisible(false);
    }
  }, [visible]);

  const handleDropdownSelect = (field: 'faculty' | 'department' | 'batch', value: string) => {
    if (field === 'faculty') {
      onChange({ faculty: value, department: '', batch: '' });
      setFacultyDropdownVisible(false);
      return;
    }

    if (field === 'department') {
      onChange({ department: value });
      setDepartmentDropdownVisible(false);
      return;
    }

    onChange({ batch: value });
    setBatchDropdownVisible(false);
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, getCardShadowStyle('primary')]}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{title}</Text>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Icon name="close" size={24} color={ANNOUNCEMENT_COLORS.textTertiary} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Title</Text>
              <TextInput
                style={[styles.textInput, getShadowStyle(2)]}
                placeholder="Enter announcement title..."
                placeholderTextColor={ANNOUNCEMENT_COLORS.textLight}
                value={announcement.title}
                onChangeText={(text) => onChange({ title: text })}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Description</Text>
              <TextInput
                style={[styles.textInput, styles.textArea, getShadowStyle(2)]}
                placeholder="Write your announcement details..."
                placeholderTextColor={ANNOUNCEMENT_COLORS.textLight}
                multiline
                numberOfLines={4}
                value={announcement.content}
                onChangeText={(text) => onChange({ content: text })}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>{imageLabel}</Text>
              <TouchableOpacity style={[styles.imageUpload, getShadowStyle(3)]} onPress={onImagePick}>
                {announcement.image ? (
                  <Image source={{ uri: announcement.image }} style={styles.uploadedImage} />
                ) : (
                  <>
                    <Icon name="cloud-upload" size={32} color={ANNOUNCEMENT_COLORS.textTertiary} />
                    <Text style={styles.uploadText}>{imageCta}</Text>
                    <Text style={styles.uploadSubtext}>PNG, JPG up to 5MB</Text>
                  </>
                )}
              </TouchableOpacity>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Target Audience</Text>

              <DropdownComponent
                visible={facultyDropdownVisible}
                onToggle={() => setFacultyDropdownVisible((prev) => !prev)}
                selectedValue={announcement.faculty}
                options={faculties}
                onSelect={(value) => handleDropdownSelect('faculty', value)}
                placeholder="Select Faculty"
              />

              <DropdownComponent
                visible={departmentDropdownVisible}
                onToggle={() => setDepartmentDropdownVisible((prev) => !prev)}
                selectedValue={announcement.department}
                options={departments[announcement.faculty] || []}
                onSelect={(value) => handleDropdownSelect('department', value)}
                placeholder="Select Department"
                disabled={!announcement.faculty}
              />

              <DropdownComponent
                visible={batchDropdownVisible}
                onToggle={() => setBatchDropdownVisible((prev) => !prev)}
                selectedValue={announcement.batch}
                options={batches}
                onSelect={(value) => handleDropdownSelect('batch', value)}
                placeholder="Select Batch"
              />
            </View>

            <View style={[styles.priorityToggle, getShadowStyle(2)]}>
              <View style={styles.toggleLabel}>
                <Text style={styles.inputLabel}>High Priority</Text>
                <Text style={styles.toggleSubtext}>Mark as urgent announcement</Text>
              </View>
              <Switch
                value={announcement.priority}
                onValueChange={(value) => onChange({ priority: value })}
                trackColor={{ false: '#e5e7eb', true: ANNOUNCEMENT_COLORS.primary }}
                thumbColor="#ffffff"
              />
            </View>
          </ScrollView>

          <View style={styles.modalFooter}>
            <TouchableOpacity style={[styles.publishButton, getShadowStyle(6, ANNOUNCEMENT_COLORS.primary, 0.3)]} onPress={onSubmit}>
              <LinearGradient colors={[ANNOUNCEMENT_COLORS.primary, ANNOUNCEMENT_COLORS.primaryLight]} style={styles.publishButtonGradient}>
                <Text style={styles.publishButtonText}>{submitLabel}</Text>
              </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.cancelButton, getShadowStyle(3)]} onPress={onClose}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const CreateAnnouncementModal = (props: CreateAnnouncementModalProps) => (
  <AnnouncementModalBase
    {...props}
    title="Create Announcement"
    submitLabel="Publish Announcement"
    imageLabel="Image (Optional)"
    imageCta="Tap to upload image"
  />
);

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: ANNOUNCEMENT_COLORS.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: ANNOUNCEMENT_COLORS.cardBackground,
    borderRadius: 20,
    width: '100%',
    maxHeight: '90%',
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: ANNOUNCEMENT_COLORS.border,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: ANNOUNCEMENT_COLORS.textPrimary,
  },
  closeButton: {
    padding: 4,
  },
  modalBody: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: ANNOUNCEMENT_COLORS.textPrimary,
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: ANNOUNCEMENT_COLORS.background,
    borderWidth: 1,
    borderColor: ANNOUNCEMENT_COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: ANNOUNCEMENT_COLORS.textPrimary,
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  imageUpload: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: ANNOUNCEMENT_COLORS.border,
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: ANNOUNCEMENT_COLORS.background,
  },
  uploadedImage: {
    width: 120,
    height: 120,
    borderRadius: 12,
  },
  uploadText: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: '600',
    color: ANNOUNCEMENT_COLORS.textSecondary,
  },
  uploadSubtext: {
    fontSize: 12,
    color: ANNOUNCEMENT_COLORS.textTertiary,
    marginTop: 4,
  },
  priorityToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: ANNOUNCEMENT_COLORS.cardBackground,
    borderRadius: 16,
    padding: 16,
  },
  toggleLabel: {
    flex: 1,
    marginRight: 12,
  },
  toggleSubtext: {
    fontSize: 14,
    color: ANNOUNCEMENT_COLORS.textTertiary,
  },
  modalFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: ANNOUNCEMENT_COLORS.border,
  },
  publishButton: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 12,
  },
  publishButtonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  publishButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  cancelButton: {
    borderRadius: 12,
    backgroundColor: ANNOUNCEMENT_COLORS.background,
    borderWidth: 1,
    borderColor: ANNOUNCEMENT_COLORS.border,
    paddingVertical: 14,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: ANNOUNCEMENT_COLORS.textSecondary,
    fontSize: 16,
    fontWeight: '600',
  },
});

export { AnnouncementModalBase };
export default CreateAnnouncementModal;
