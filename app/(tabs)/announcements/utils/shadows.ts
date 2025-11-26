import { Platform } from 'react-native';
import { ANNOUNCEMENT_COLORS } from '../constants';

export const getShadowStyle = (elevation: number = 6, shadowColor: string = '#000', opacity: number = 0.08) => {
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

export const getCardShadowStyle = (
  type: 'primary' | 'danger' | 'success' | 'warning' = 'primary'
) => {
  const shadowColorMap = {
    primary: ANNOUNCEMENT_COLORS.primary,
    danger: ANNOUNCEMENT_COLORS.danger,
    success: ANNOUNCEMENT_COLORS.success,
    warning: ANNOUNCEMENT_COLORS.warning,
  };

  return {
    backgroundColor: ANNOUNCEMENT_COLORS.cardBackground,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.9)',
    ...(Platform.OS === 'ios'
      ? {
          shadowColor: shadowColorMap[type],
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.1,
          shadowRadius: 18,
        }
      : {
          elevation: 10,
          shadowColor: shadowColorMap[type],
        }),
  };
};



