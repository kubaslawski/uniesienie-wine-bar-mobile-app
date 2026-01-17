import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, G, Circle } from 'react-native-svg';
import { colors } from '../theme';

interface WineGlassIconProps {
  size?: number;
  color?: string;
  filled?: boolean;
}

export const WineGlassIcon: React.FC<WineGlassIconProps> = ({
  size = 24,
  color = colors.secondary.cream,
  filled = false,
}) => {
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
      >
        <Path
          d="M8 2h8v7a4 4 0 01-4 4v0a4 4 0 01-4-4V2z"
          stroke={color}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill={filled ? color : 'none'}
          fillOpacity={filled ? 0.3 : 0}
        />
        <Path
          d="M12 13v7M8 22h8"
          stroke={color}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {filled && (
          <Path
            d="M8.5 5h7v4a3.5 3.5 0 01-3.5 3.5v0a3.5 3.5 0 01-3.5-3.5V5z"
            fill={color}
            fillOpacity={0.4}
          />
        )}
      </Svg>
    </View>
  );
};

// Logo component based on the Uniesienie design
export const UniesienieLogo: React.FC<{ size?: number; color?: string }> = ({
  size = 120,
  color = colors.secondary.cream,
}) => {
  const scale = size / 120;
  
  return (
    <View style={{ width: size, height: size * 1.2 }}>
      <Svg
        width={size}
        height={size * 1.2}
        viewBox="0 0 120 144"
        fill="none"
      >
        <G transform={`scale(${scale})`}>
          {/* Wine glass bowl */}
          <Path
            d="M35 20 Q35 5, 60 5 Q85 5, 85 20 L80 65 Q80 85, 60 85 Q40 85, 40 65 Z"
            stroke={color}
            strokeWidth={1.2}
            fill="none"
          />
          {/* Wine level */}
          <Path
            d="M42 45 Q42 65, 60 70 Q78 65, 78 45"
            stroke={color}
            strokeWidth={0.8}
            fill={color}
            fillOpacity={0.15}
          />
          {/* Glass stem */}
          <Path
            d="M60 85 L60 115"
            stroke={color}
            strokeWidth={1.2}
          />
          {/* Glass base */}
          <Path
            d="M45 115 Q60 120, 75 115"
            stroke={color}
            strokeWidth={1.2}
            fill="none"
          />
          {/* Hand outline - elegant curved lines */}
          <Path
            d="M25 70 Q20 85, 35 95 Q45 100, 55 90"
            stroke={color}
            strokeWidth={1}
            fill="none"
          />
          <Path
            d="M30 75 Q35 82, 40 85"
            stroke={color}
            strokeWidth={0.8}
            fill="none"
          />
          <Path
            d="M32 80 Q38 88, 45 88"
            stroke={color}
            strokeWidth={0.8}
            fill="none"
          />
        </G>
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default WineGlassIcon;

