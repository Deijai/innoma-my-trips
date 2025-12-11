import { useThemeStore } from '@/stores/themeStore';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';

type Props = TouchableOpacityProps & {
    title: string;
    iconName?: string;
    transparent?: boolean;
}

export default function Button({ title, iconName, transparent, ...rest }: Props) {
    const { theme } = useThemeStore();
    return (
        <TouchableOpacity style={[styles.container, { backgroundColor: transparent ? 'transparent' : theme.colors.primary }]} {...rest} activeOpacity={0.8}>
            <Text style={[styles.title, { color: transparent ? theme.colors.primary : theme.colors.background }]}>{title}</Text>
            {iconName && <Ionicons name={iconName as any} size={24} color={transparent ? theme.colors.primary : theme.colors.background} />}
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        height: 60,
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
        marginTop: 8,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        marginRight: 8,
    }
})