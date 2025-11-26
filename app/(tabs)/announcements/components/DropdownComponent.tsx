import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, ScrollView } from 'react-native';
import { MaterialIcons as Icon } from '@expo/vector-icons';

import { ANNOUNCEMENT_COLORS } from '../constants';
import { getShadowStyle } from '../utils/shadows';

type DropdownComponentProps = {
  visible: boolean;
  onToggle: () => void;
  selectedValue: string;
  options: string[];
  onSelect: (value: string) => void;
  placeholder: string;
  disabled?: boolean;
};

const DropdownComponent = ({
  visible,
  onToggle,
  selectedValue,
  options,
  onSelect,
  placeholder,
  disabled = false,
}: DropdownComponentProps) => (
  <View style={styles.dropdownContainer}>
    <TouchableOpacity
      style={[styles.selectInput, disabled && styles.disabledInput]}
      onPress={onToggle}
      disabled={disabled}
    >
      <Text style={selectedValue ? styles.selectText : styles.placeholderText}>
        {selectedValue || placeholder}
      </Text>
      <Icon name={visible ? 'keyboard-arrow-up' : 'keyboard-arrow-down'} size={20} color={ANNOUNCEMENT_COLORS.textTertiary} />
    </TouchableOpacity>

    {visible && (
      <View style={[styles.dropdownList, getShadowStyle(8)]}>
        <ScrollView style={styles.dropdownScroll} nestedScrollEnabled showsVerticalScrollIndicator={false}>
          {options.map((option) => (
            <TouchableOpacity key={option} style={styles.dropdownItem} onPress={() => onSelect(option)}>
              <Text style={styles.dropdownItemText}>{option}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    )}
  </View>
);

const styles = StyleSheet.create({
  dropdownContainer: {
    marginTop: 12,
  },
  selectInput: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: ANNOUNCEMENT_COLORS.border,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectText: {
    color: ANNOUNCEMENT_COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '500',
  },
  placeholderText: {
    color: ANNOUNCEMENT_COLORS.textLight,
    fontSize: 16,
  },
  disabledInput: {
    opacity: 0.5,
  },
  dropdownList: {
    marginTop: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: ANNOUNCEMENT_COLORS.border,
    maxHeight: 180,
    backgroundColor: ANNOUNCEMENT_COLORS.cardBackground,
    overflow: 'hidden',
  },
  dropdownScroll: {
    maxHeight: 180,
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: ANNOUNCEMENT_COLORS.border,
  },
  dropdownItemText: {
    color: ANNOUNCEMENT_COLORS.textPrimary,
    fontSize: 16,
  },
});

export default DropdownComponent;



