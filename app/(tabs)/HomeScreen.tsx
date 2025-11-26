import React, { useEffect, useRef } from 'react';
import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import { hexToRgb } from '../utils/colors';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Animated, 
  Easing, 
  Dimensions, 
  TouchableOpacity,
  Platform 
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
// Using expo-blur instead of @react-native-community/blur

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  
  // Modern color palette with rgba transparency
  const COLORS = {
    // Primary Colors
    primary: '#6366f1',
    primaryLight: '#8b5cf6',
    
    // Success Colors
    success: '#059669',
    successLight: '#10b981',
    
    // Danger Colors
    danger: '#dc2626',
    dangerLight: '#ef4444',
    
    // Warning Colors
    warning: '#d97706',
    warningLight: '#f59e0b',
    
    // Neutral Colors
    background: '#f8fafc',
    cardBackground: '#ffffff',
    textPrimary: '#0f172a',
    textSecondary: '#475569',
    textTertiary: '#64748b',
    textLight: '#9ca3af',
    border: 'rgba(241,245,249,0.8)',
    
    // Gradient Backgrounds with rgba
    cardGradients: {
      primary: ['rgba(238,242,255,0.9)', 'rgba(250,245,255,0.9)'] as const,
      success: ['rgba(236,253,245,0.9)', 'rgba(240,253,249,0.9)'] as const,
      danger: ['rgba(254,242,242,0.9)', 'rgba(254,247,247,0.9)'] as const,
      warning: ['rgba(255,251,235,0.9)', 'rgba(254,252,232,0.9)'] as const,
    }
  };

  // Responsive card dimensions
  const CARD_DIMENSIONS = {
    width: (screenWidth - 48) / 2,
    height: Math.min(190, screenHeight * 0.22),
  };

  const startAnimations = () => {
    // Reset animations
    fadeAnim.setValue(0);
    slideAnim.setValue(30);
    scaleAnim.setValue(0.9);

    // Animation sequence
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        easing: Easing.out(Easing.back(1.2)),
        useNativeDriver: true,
      }),
    ]).start();
  };

  useEffect(() => {
    startAnimations();
  }, []);

  // Re-trigger animations when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      startAnimations();
    }, [])
  );

  // Simplified shadow utility
  const getShadowStyle = (elevation: number = 6, shadowColor: string = '#000', opacity: number = 0.08) => {
    if (Platform.OS === 'ios') {
      return {
        shadowColor,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: opacity,
        shadowRadius: 12,
      };
    }
    return {
      elevation,
      shadowColor,
    };
  };

  const getSmallShadowStyle = (elevation: number = 3, shadowColor: string = '#000', opacity: number = 0.05) => {
    if (Platform.OS === 'ios') {
      return {
        shadowColor,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: opacity,
        shadowRadius: 6,
      };
    }
    return {
      elevation,
      shadowColor,
    };
  };

  // Cards View Component
  const CardsView = () => (
    <View style={styles.grid}>
      {[
        {
          title: 'Total Clubs',
          count: '9',
          badge: '+2',
          icon: 'people-outline',
          colors: [COLORS.primary, COLORS.primaryLight],
          gradient: COLORS.cardGradients.primary,
          route: '/components/clubs/QueueTable', // updated route
        },
        {
          title: 'Total Channels',
          count: '12',
          badge: '+3',
          icon: 'chatbubble-ellipses-outline',
          colors: [COLORS.success, COLORS.successLight],
          gradient: COLORS.cardGradients.success,
          route: '/channels/ChannelsScreen',
        },
        {
          title: 'Total Announcements',
          count: '4',
          badge: '+4',
          icon: 'megaphone-outline',
          colors: [COLORS.danger, COLORS.dangerLight],
          gradient: COLORS.cardGradients.danger,
          route: '/announcements',
        },
        {
          title: 'Requests Pending',
          count: '2',
          badge: '+5',
          icon: 'time-outline',
          colors: [COLORS.warning, COLORS.warningLight],
          gradient: COLORS.cardGradients.warning,
          route: '/queue',
        },
      ].map((card, index) => (
        <Animated.View
          key={card.title}
          style={[
            styles.cardWrapper,
            {
              width: CARD_DIMENSIONS.width,
              height: CARD_DIMENSIONS.height,
              opacity: fadeAnim,
              transform: [
                { 
                  translateY: slideAnim.interpolate({
                    inputRange: [0, 30],
                    outputRange: [0, 30 - (index * 5)]
                  })
                },
                { scale: scaleAnim }
              ]
            }
          ]}
        >
          <View 
            style={[
              styles.card, 
              { 
                backgroundColor: COLORS.cardBackground,
                borderColor: 'rgba(255, 255, 255, 0.9)',
              },
              getShadowStyle(8)
            ]}
          >
            <LinearGradient
              colors={card.gradient}
              style={styles.cardBackground}
            />
            
            <View style={styles.cardContent}>
              <View style={styles.cardHeader}>
                <View style={[styles.iconWrapper, { backgroundColor: `rgba(${hexToRgb(card.colors[0])}, 0.1)` }]}>
                  <Ionicons name={card.icon as any} size={24} color={card.colors[0]} />
                </View>
                <View style={[styles.badge, getSmallShadowStyle(4)]}>
                  <LinearGradient
                    colors={card.colors as [string, string, ...string[]]}
                    style={styles.badgeGradient}
                  >
                    <Text style={styles.badgeText}>{card.badge}</Text>
                  </LinearGradient>
                </View>
              </View>

              <View style={styles.cardBody}>
                <Text style={[styles.cardNumber, { color: COLORS.textPrimary }]}>{card.count}</Text>
                <Text style={[styles.cardTitle, { color: COLORS.textSecondary }]}>{card.title}</Text>
              </View>
              
              <TouchableOpacity 
                style={styles.linkButton}
                onPress={() => router.push(card.route as any)}
              >
                <Text style={[styles.link, { color: card.colors[0] }]}>
                  {card.title.includes('Requests') ? 'Review requests' : 'See all'}
                </Text>
                <Ionicons name="chevron-forward" size={16} color={card.colors[0]} />
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: COLORS.background }]} edges={['top']}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <Animated.View 
          style={[
            styles.headerContainer,
            {
              opacity: fadeAnim,
              transform: [
                { translateY: slideAnim },
                { scale: scaleAnim }
              ]
            }
          ]}
        >
          <View style={styles.headerContent}>
            <View>
              <Text style={[styles.welcomeText, { color: COLORS.textTertiary }]}>Welcome back,</Text>
              <Text style={[styles.header, { color: COLORS.textPrimary }]}>JuHub Admin</Text>
            </View>
            <TouchableOpacity 
              style={[styles.profileButton, getShadowStyle(6, COLORS.primary, 0.2)]}
              onPress={() => router.push('./profile' as any)}
            >
              <LinearGradient
                colors={[COLORS.primary, COLORS.primaryLight]}
                style={styles.profileGradient}
              >
                <Text style={styles.profileText}>AS</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
          <Text style={[styles.title, { color: COLORS.textPrimary }]}>Dashboard Overview</Text>
          <Text style={[styles.subtitle, { color: COLORS.textTertiary }]}>Manage your university community</Text>
        </Animated.View>

        {/* Stats Grid */}
        <CardsView />

        {/* Quick Actions Section */}
        <Animated.View 
          style={[
            styles.actionsSection,
            {
              opacity: fadeAnim,
              transform: [
                { translateY: slideAnim },
                { scale: scaleAnim }
              ]
            }
          ]}
        >
          <Text style={[styles.sectionTitle, { color: COLORS.textPrimary }]}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity 
              style={styles.actionItem}
              onPress={() => router.push('/clubs' as any)}
            >
              <LinearGradient
                colors={[COLORS.primary, COLORS.primaryLight]}
                style={[styles.actionIcon, getShadowStyle(6)]}
              >
                <Ionicons name="add-circle-outline" size={24} color="white" />
              </LinearGradient>
              <Text style={[styles.actionText, { color: COLORS.textSecondary }]}>Add Club</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.actionItem}
              onPress={() => router.push('/announcements' as any)}
            >
              <LinearGradient
                colors={[COLORS.success, COLORS.successLight]}
                style={[styles.actionIcon, getShadowStyle(6)]}
              >
                <Ionicons name="notifications-outline" size={24} color="white" />
              </LinearGradient>
              <Text style={[styles.actionText, { color: COLORS.textSecondary }]}>Announce</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.actionItem}
              onPress={() => router.push('/profile' as any)}
            >
              <LinearGradient
                colors={[COLORS.warning, COLORS.warningLight]}
                style={[styles.actionIcon, getShadowStyle(6)]}
              >
                <Ionicons name="settings-outline" size={24} color="white" />
              </LinearGradient>
              <Text style={[styles.actionText, { color: COLORS.textSecondary }]}>Settings</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Recent Activity Section with Blur */}
        <Animated.View 
          style={[
            styles.activitySection,
            {
              opacity: fadeAnim,
              transform: [
                { translateY: slideAnim },
                { scale: scaleAnim }
              ]
            }
          ]}
        >
          <Text style={[styles.sectionTitle, { color: COLORS.textPrimary }]}>Recent Activity</Text>
          <View style={[
            styles.activityList, 
            { 
              backgroundColor: COLORS.cardBackground,
              borderColor: COLORS.border,
            },
            getShadowStyle(4)
          ]}>
            <BlurView intensity={80} tint="light" style={styles.blurOverlay}>
              {[
                {
                  icon: 'person-add-outline',
                  text: 'New club registration request',
                  time: '2 hours ago',
                  color: COLORS.primary,
                },
                {
                  icon: 'chatbubble-outline',
                  text: 'New message in General channel',
                  time: '5 hours ago',
                  color: COLORS.success,
                },
                {
                  icon: 'megaphone-outline',
                  text: 'New announcement published',
                  time: '1 day ago',
                  color: COLORS.danger,
                },
              ].map((activity, index) => (
                <View 
                  key={index}
                  style={[
                    styles.activityItem, 
                    { borderBottomColor: COLORS.border },
                    index === 2 && { borderBottomWidth: 0 }
                  ]}
                >
                      <View style={[styles.activityIcon, { backgroundColor: `rgba(${hexToRgb(activity.color)}, 0.1)` }]}>
                        <Ionicons name={activity.icon as any} size={20} color={activity.color} />
                      </View>
                      <View style={styles.activityTextContainer}>
                        <Text style={[styles.activityText, { color: COLORS.textPrimary }]}>{activity.text}</Text>
                        <Text style={[styles.activityTime, { color: COLORS.textTertiary }]}>{activity.time}</Text>
                      </View>
                </View>
              ))}
            </BlurView>
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 20,
  },
  headerContainer: {
    marginBottom: 30,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  welcomeText: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  header: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  profileButton: {
    borderRadius: 25,
    overflow: 'hidden',
  },
  profileGradient: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 8,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
    gap: 8,
  },
  cardWrapper: {
    marginBottom: 16,
    borderRadius: 24,
    overflow: 'hidden',
  },
card: {
  borderRadius: 24,
  padding: 20,
  borderWidth: 1,
  width: '100%',
  height: '100%',
  overflow: 'hidden',
  borderColor: 'rgba(117, 115, 115, 0.33)',
  backgroundColor: '#4747475b',
  
  // Primary shadow (main depth)
  shadowColor: '#000',
  shadowOffset: {
    width: 0,
    height: 8,
  },
  shadowOpacity: 1,
  shadowRadius: 16,
  
  // Secondary shadow (soft ambient)
  ...Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 1,
      shadowRadius: 8,
    },
  }),
  elevation: 10,
},
  cardBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  cardContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  iconWrapper: {
    padding: 10,
    borderRadius: 14,
  },
  badge: {
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.7)',
  },
  badgeGradient: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '700',
  },
  cardBody: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 8,
  },
  cardNumber: {
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 8,
    letterSpacing: -1,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: -0.3,
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  link: {
    fontSize: 14,
    fontWeight: '700',
    marginRight: 4,
  },
  actionsSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 20,
    letterSpacing: -0.5,
  },
  actionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionItem: {
    alignItems: 'center',
    width: '30%',
  },
  actionIcon: {
    width: 60,
    height: 60,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  activitySection: {
    marginBottom: 30,
  },
  activityList: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 12,
    fontWeight: '500',
  },
  activityTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  blurOverlay: {
    borderRadius: 12,
    overflow: 'hidden',
    padding: 20,
  },
});