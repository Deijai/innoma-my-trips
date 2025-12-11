// components/ui/InputField.tsx
import { useThemeStore } from '@/stores/themeStore';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    TouchableOpacity,
    View,
    ViewStyle,
} from 'react-native';

type InputFieldProps = TextInputProps & {
    label?: string;
    iconLeft?: keyof typeof Ionicons.glyphMap;
    isPassword?: boolean;
    containerStyle?: ViewStyle;
};

export function InputField({
    label,
    iconLeft,
    isPassword = false,
    containerStyle,
    secureTextEntry,
    ...textInputProps
}: InputFieldProps) {
    const { theme } = useThemeStore();
    const [isSecure, setIsSecure] = useState<boolean>(
        isPassword || !!secureTextEntry
    );

    const handleToggleSecure = () => {
        if (!isPassword) return;
        setIsSecure((prev) => !prev);
    };

    const showRightIcon = isPassword;

    return (
        <View style={containerStyle}>
            {!!label && (
                <Text
                    style={[
                        styles.label,
                        { color: theme.colors.textSecondary || '#7E8A9A' },
                    ]}
                >
                    {label}
                </Text>
            )}

            <View
                style={[
                    styles.inputContainer,
                    {
                        backgroundColor:
                            theme.colors.card || 'rgba(248, 250, 252, 0.96)',
                        borderColor:
                            theme.colors.border || 'rgba(226, 232, 240, 0.9)',
                    },
                ]}
            >
                {iconLeft && (
                    <View style={styles.leftIconWrapper}>
                        <Ionicons
                            name={iconLeft}
                            size={18}
                            color={theme.colors.textSecondary || '#A0AEC0'}
                        />
                    </View>
                )}

                <TextInput
                    style={[
                        styles.input,
                        {
                            color: theme.colors.text || '#111827',
                        },
                    ]}
                    placeholderTextColor={
                        theme.colors.textSecondary || '#A0AEC0'
                    }
                    secureTextEntry={isPassword ? isSecure : secureTextEntry}
                    {...textInputProps}
                />

                {showRightIcon && (
                    <TouchableOpacity
                        onPress={handleToggleSecure}
                        style={styles.rightIconWrapper}
                        activeOpacity={0.7}
                    >
                        <Ionicons
                            name={isSecure ? 'eye-off-outline' : 'eye-outline'}
                            size={18}
                            color={theme.colors.textSecondary || '#A0AEC0'}
                        />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    label: {
        fontSize: 14,
        fontWeight: '500',
        marginBottom: 6,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 18,
        paddingHorizontal: 14,
        height: 54,

        borderWidth: 1,
        // sombra bem leve igual card
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.04,
        shadowRadius: 12,
        elevation: 2,
    },
    leftIconWrapper: {
        marginRight: 8,
    },
    rightIconWrapper: {
        marginLeft: 8,
    },
    input: {
        flex: 1,
        fontSize: 16,
        paddingVertical: 0,
    },
});
