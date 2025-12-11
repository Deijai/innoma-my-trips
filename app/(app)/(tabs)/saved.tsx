// app/(app)/saved.tsx
import { useThemeStore } from '@/stores/themeStore';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    ImageBackground,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MOCK_SAVED = [
    {
        id: 'p1',
        name: 'Praia do Camilo',
        location: 'Lagos, Portugal',
        tripTitle: 'Portugal Road Trip',
        photo:
            'https://images.unsplash.com/photo-1521292270410-a8c53642e9d0?auto=format&fit=crop&w=900&q=80',
    },
    {
        id: 'p2',
        name: 'Shibuya Crossing',
        location: 'Tokyo, Japan',
        tripTitle: 'Tokyo Nights',
        photo:
            'https://images.unsplash.com/photo-1518727818782-ed5342c4e9d0?auto=format&fit=crop&w=900&q=80',
    },
];

export default function SavedScreen() {
    const { theme } = useThemeStore();
    const router = useRouter();

    const openPlace = (id: string) => {
        router.push(`/(app)/trip/place/${id}`);
    };

    return (
        <SafeAreaView
            style={[
                styles.safeArea,
                { backgroundColor: theme.colors.background || '#FFFFFF' },
            ]}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.header}>
                    <Text
                        style={[
                            styles.title,
                            { color: theme.colors.text || '#111827' },
                        ]}
                    >
                        Saved Places
                    </Text>
                    <Text
                        style={[
                            styles.subtitle,
                            {
                                color:
                                    theme.colors.textSecondary || '#6B7280',
                            },
                        ]}
                    >
                        Your favorite spots across all trips.
                    </Text>
                </View>

                {MOCK_SAVED.length === 0 && (
                    <Text
                        style={[
                            styles.emptyText,
                            {
                                color:
                                    theme.colors.textSecondary || '#9CA3AF',
                            },
                        ]}
                    >
                        You haven&apos;t saved any places yet.
                    </Text>
                )}

                {MOCK_SAVED.map((place) => (
                    <TouchableOpacity
                        key={place.id}
                        style={styles.card}
                        activeOpacity={0.9}
                        onPress={() => openPlace(place.id)}
                    >
                        <ImageBackground
                            source={{ uri: place.photo }}
                            style={styles.cardImage}
                            imageStyle={styles.cardImageInner}
                        >
                            <View style={styles.cardOverlay} />
                        </ImageBackground>

                        <View style={styles.cardInfo}>
                            <Text
                                style={[
                                    styles.placeName,
                                    {
                                        color:
                                            theme.colors.text || '#111827',
                                    },
                                ]}
                            >
                                {place.name}
                            </Text>
                            <Text
                                style={[
                                    styles.placeLocation,
                                    {
                                        color:
                                            theme.colors.textSecondary ||
                                            '#6B7280',
                                    },
                                ]}
                            >
                                {place.location}
                            </Text>
                            <View style={styles.tripTag}>
                                <Ionicons
                                    name="map-outline"
                                    size={12}
                                    color="#F9735B"
                                />
                                <Text style={styles.tripTagText}>
                                    {place.tripTitle}
                                </Text>
                            </View>
                        </View>

                        <Ionicons
                            name="heart"
                            size={18}
                            color="#F9735B"
                        />
                    </TouchableOpacity>
                ))}

                <View style={{ height: 24 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1 },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 12,
    },
    header: {
        marginBottom: 16,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
    },
    subtitle: {
        fontSize: 13,
        marginTop: 4,
    },
    emptyText: {
        fontSize: 13,
        fontStyle: 'italic',
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 16,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        padding: 10,
        marginBottom: 10,
        gap: 10,
    },
    cardImage: {
        width: 58,
        height: 58,
    },
    cardImageInner: {
        borderRadius: 14,
    },
    cardOverlay: {
        ...StyleSheet.absoluteFillObject,
        borderRadius: 14,
        backgroundColor: 'rgba(0,0,0,0.15)',
    },
    cardInfo: {
        flex: 1,
    },
    placeName: {
        fontSize: 14,
        fontWeight: '600',
    },
    placeLocation: {
        fontSize: 12,
        marginTop: 2,
    },
    tripTag: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
        gap: 4,
    },
    tripTagText: {
        fontSize: 11,
        color: '#F9735B',
        fontWeight: '500',
    },
});
