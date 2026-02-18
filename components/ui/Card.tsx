import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { APP_COLORS } from '@/constants/app-constants';

interface CardProps {
    children: React.ReactNode;
    style?: StyleProp<ViewStyle>;
    variant?: 'elevated' | 'flat' | 'outline';
}

export function Card({ children, style, variant = 'elevated' }: CardProps) {
    return (
        <View style={[
            styles.card,
            variant === 'elevated' && styles.elevated,
            variant === 'outline' && styles.outline,
            style
        ]}>
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 16,
        overflow: 'hidden',
    },
    elevated: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 8,
    },
    outline: {
        borderWidth: 2,
        borderColor: '#F3F4F6',
        elevation: 0,
        shadowOpacity: 0,
    },
});
