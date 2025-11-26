import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

interface StatsCardProps {
  title: string;
  number: number;
  icon: string;
  link: string;
  gradient: [string, string];
  bgGradient: [string, string];
  iconColor: string;
  screen: string;
}

const StatsCard = ({
  title,
  number,
  icon,
  link,
  gradient,
  bgGradient,
  iconColor,
  screen,
}: StatsCardProps) => {
  const handlePress = () => {
    router.push(`../(tabs)/${screen}`);
  };

  return (
    <TouchableOpacity onPress={handlePress} style={styles.cardContainer}>
      <LinearGradient
        colors={bgGradient}
        style={styles.card}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.title}>{title}</Text>
          <Ionicons name={icon as any} size={24} color={iconColor} />
        </View>
        
        <View style={styles.cardContent}>
          <Text style={[styles.number, { color: gradient[0] }]}>{number}</Text>
        </View>
        
        <TouchableOpacity style={styles.linkContainer} onPress={handlePress}>
          <Text style={[styles.linkText, { color: gradient[0] }]}>{link}</Text>
          <Ionicons name="chevron-forward" size={16} color={gradient[0]} />
        </TouchableOpacity>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default StatsCard;

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2 - 8;

const styles = StyleSheet.create({
  cardContainer: {
    width: CARD_WIDTH,
    marginBottom: 16,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  card: {
    padding: 16,
    borderRadius: 16,
    height: 160,
    justifyContent: 'space-between',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 14,
    fontWeight: '500',
    color: '#4b5563',
  },
  cardContent: {
    marginBottom: 16,
  },
  number: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  linkContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  linkText: {
    fontSize: 12,
    fontWeight: '500',
    marginRight: 4,
  },
});
