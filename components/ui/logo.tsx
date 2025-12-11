import { useThemeStore } from '@/stores/themeStore';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, View } from 'react-native';


type Props = {
    iconSize: number;
    width: number;
    height: number;
}

export default function Logo({ iconSize, width, height }: Props) {
    const { theme } = useThemeStore();
    return (
        <View style={[styles.container, { backgroundColor: theme.colors.primarySemiTransparent, width: width, height: height }]}>
            <Ionicons name="airplane" size={iconSize} color={theme.colors.background} />
        </View>
    )
}


const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
    }
})