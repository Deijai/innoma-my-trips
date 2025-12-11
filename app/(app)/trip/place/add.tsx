// app/(app)/trip/place/add.tsx
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Button from '@/components/ui/button';
import { InputField } from '@/components/ui/InputField';
import { useThemeStore } from '@/stores/themeStore';

export default function AddVisitedPlaceScreen() {
    const { theme } = useThemeStore();
    const router = useRouter();

    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [day, setDay] = useState('');
    const [location, setLocation] = useState('');

    const handleBack = () => router.back();

    const handleSave = () => {
        // TODO: salvar no backend
        router.replace('/(app)/trip/place/success');
    };

    return (
        <LinearGradient colors={['#FFEFE4', '#FFFFFF']} style={{ flex: 1 }}>
            <SafeAreaView style={styles.safeArea}>
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    bounces={false}
                >
                    {/* HEADER */}
                    <View style={styles.header}>
                        <TouchableOpacity
                            style={styles.backButton}
                            onPress={handleBack}
                        >
                            <Ionicons
                                name="chevron-back"
                                size={20}
                                color={theme.colors.text || '#111827'}
                            />
                        </TouchableOpacity>

                        <Text
                            style={[
                                styles.headerTitle,
                                { color: theme.colors.text || '#111827' },
                            ]}
                        >
                            Add Visited Place
                        </Text>

                        <View style={{ width: 32 }} />
                    </View>

                    <Text
                        style={[
                            styles.subtitle,
                            { color: theme.colors.textSecondary || '#6B7280' },
                        ]}
                    >
                        Save a spot you&apos;ve visited so it appears in your
                        trip timeline and map.
                    </Text>

                    {/* FORM */}
                    <View style={styles.form}>
                        <InputField
                            label="Place Name"
                            placeholder="Fushimi Inari Taisha"
                            iconLeft="location-outline"
                            value={name}
                            onChangeText={setName}
                            containerStyle={{ marginBottom: 16 }}
                        />

                        <InputField
                            label="Category"
                            placeholder="Temple, Restaurant, Hotel..."
                            iconLeft="pricetag-outline"
                            value={category}
                            onChangeText={setCategory}
                            containerStyle={{ marginBottom: 16 }}
                        />

                        <InputField
                            label="Day of Trip"
                            placeholder="2"
                            iconLeft="calendar-outline"
                            value={day}
                            onChangeText={setDay}
                            keyboardType="numeric"
                            containerStyle={{ marginBottom: 16 }}
                        />

                        <InputField
                            label="Location"
                            placeholder="Search or paste address"
                            iconLeft="map-outline"
                            value={location}
                            onChangeText={setLocation}
                        />

                        <TouchableOpacity style={styles.mapPickerButton}>
                            <Ionicons
                                name="pin-outline"
                                size={16}
                                color={theme.colors.primary || '#F9735B'}
                            />
                            <Text
                                style={[
                                    styles.mapPickerText,
                                    {
                                        color:
                                            theme.colors.primary || '#F9735B',
                                    },
                                ]}
                            >
                                Pick on map (mock)
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.footer}>
                        <Button
                            title="Save place"
                            iconName="checkmark"
                            onPress={handleSave}
                        />
                    </View>
                </ScrollView>
            </SafeAreaView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1 },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingTop: 16,
        paddingBottom: 24,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    backButton: {
        width: 32,
        height: 32,
        borderRadius: 999,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: { fontSize: 18, fontWeight: '700' },
    subtitle: { fontSize: 13, marginBottom: 16 },
    form: { marginTop: 8 },
    mapPickerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        gap: 4,
    },
    mapPickerText: {
        fontSize: 13,
        fontWeight: '500',
    },
    footer: {
        marginTop: 24,
    },
});
