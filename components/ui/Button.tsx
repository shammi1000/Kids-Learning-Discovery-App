import { TouchableOpacity, Text, StyleSheet, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { APP_COLORS } from '@/constants/app-constants';

interface ButtonProps {
    title: string;
    onPress: () => void;
    style?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
    variant?: 'primary' | 'secondary' | 'outline';
    size?: 'sm' | 'md' | 'lg';
    disabled?: boolean;
}

export function Button({
    title,
    onPress,
    style,
    textStyle,
    variant = 'primary',
    size = 'md',
    disabled = false
}: ButtonProps) {
    const getVariantStyles = (): ViewStyle => {
        switch (variant) {
            case 'secondary':
                return { backgroundColor: APP_COLORS.primary.pink };
            case 'outline':
                return {
                    backgroundColor: 'transparent',
                    borderWidth: 2,
                    borderColor: APP_COLORS.primary.purple
                };
            default:
                return { backgroundColor: APP_COLORS.primary.purple };
        }
    };

    const getSizeStyles = (): ViewStyle => {
        switch (size) {
            case 'sm':
                return { paddingVertical: 8, paddingHorizontal: 16 };
            case 'lg':
                return { paddingVertical: 16, paddingHorizontal: 32 };
            default:
                return { paddingVertical: 12, paddingHorizontal: 24 };
        }
    };

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={disabled}
            activeOpacity={0.8}
            style={[
                styles.button,
                getVariantStyles(),
                getSizeStyles(),
                disabled && styles.disabled,
                style
            ]}
        >
            <Text style={[
                styles.text,
                variant === 'outline' && { color: APP_COLORS.primary.purple },
                textStyle
            ]}>
                {title}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        borderRadius: 99,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 4,
    },
    text: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 18,
        textAlign: 'center',
    },
    disabled: {
        opacity: 0.5,
    },
});
