import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { ANNOUNCEMENT_COLORS } from '../constants';
import { getCardShadowStyle, getShadowStyle } from '../utils/shadows';

type DeleteModalProps = {
  visible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

const DeleteModal = ({ visible, onConfirm, onCancel }: DeleteModalProps) => (
  <Modal visible={visible} animationType="fade" transparent onRequestClose={onCancel}>
    <View style={styles.modalOverlay}>
      <View style={[styles.deleteModalContent, getCardShadowStyle('danger')]}>
        <View style={styles.deleteIconContainer}>
          <MaterialCommunityIcons name="trash-can" size={32} color={ANNOUNCEMENT_COLORS.danger} />
        </View>
        <Text style={styles.deleteModalTitle}>Delete Announcement</Text>
        <Text style={styles.deleteModalText}>
          Are you sure you want to delete this announcement? This action cannot be undone.
        </Text>
        <View style={styles.deleteModalActions}>
          <TouchableOpacity
            style={[styles.deleteButton, getShadowStyle(6, ANNOUNCEMENT_COLORS.danger, 0.3)]}
            onPress={onConfirm}
          >
            <LinearGradient colors={[ANNOUNCEMENT_COLORS.danger, '#ef4444']} style={styles.deleteButtonGradient}>
              <Text style={styles.deleteButtonText}>Delete</Text>
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.cancelDeleteButton, getShadowStyle(3)]}
            onPress={onCancel}
          >
            <Text style={styles.cancelDeleteButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  </Modal>
);

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: ANNOUNCEMENT_COLORS.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  deleteModalContent: {
    backgroundColor: ANNOUNCEMENT_COLORS.cardBackground,
    borderRadius: 20,
    width: '100%',
    padding: 24,
  },
  deleteIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(239,68,68,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 16,
  },
  deleteModalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: ANNOUNCEMENT_COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: 12,
  },
  deleteModalText: {
    fontSize: 16,
    color: ANNOUNCEMENT_COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
  },
  deleteModalActions: {
    flexDirection: 'column',
    gap: 12,
  },
  deleteButton: {
    borderRadius: 14,
    overflow: 'hidden',
  },
  deleteButtonGradient: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelDeleteButton: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: ANNOUNCEMENT_COLORS.border,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: ANNOUNCEMENT_COLORS.cardBackground,
  },
  cancelDeleteButtonText: {
    color: ANNOUNCEMENT_COLORS.textSecondary,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default DeleteModal;



