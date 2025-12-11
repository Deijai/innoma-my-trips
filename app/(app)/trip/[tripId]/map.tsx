// app/(app)/trip/[tripId]/map.tsx
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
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

const MOCK_TRIP = {
    title: 'Kyoto Sakura Escape',
    location: 'Kyoto, Japan',
    days: 7,
    cover:
        'https://images.unsplash.com/photo-1545569341-9eb8b30979d3?auto=format&fit=crop&w=900&q=80',
};

const MOCK_PLACES = [
    {
        id: 'p1',
        name: 'Fushimi Inari Taisha',
        type: 'Temple',
        day: 2,
    },
    {
        id: 'p2',
        name: 'Kiyomizu-dera',
        type: 'Temple',
        day: 2,
    },
    {
        id: 'p3',
        name: 'Gion District',
        type: 'Neighborhood',
        day: 1,
    },
];

export default function TripMapScreen() {
    const { tripId } = useLocalSearchParams<{ tripId: string }>();
    const router = useRouter();

    const goBack = () => router.back();
    const goToTimeline = () => router.replace(`/(app)/trip/${tripId}`);
    const goToGallery = () => router.replace(`/(app)/trip/${tripId}/gallery`);
    const goToNotes = () => router.replace(`/(app)/trip/${tripId}/notes`);

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* HERO */}
                <View style={styles.heroWrapper}>
                    <ImageBackground
                        source={{ uri: MOCK_TRIP.cover }}
                        style={styles.heroBackground}
                        imageStyle={styles.heroImage}
                    >
                        <View style={styles.heroOverlay} />

                        <View style={styles.heroTopBar}>
                            <TouchableOpacity
                                style={styles.heroIconButton}
                                onPress={goBack}
                            >
                                <Ionicons
                                    name="chevron-back"
                                    size={18}
                                    color="#fff"
                                />
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.heroIconButton}>
                                <Ionicons
                                    name="ellipsis-horizontal"
                                    size={18}
                                    color="#fff"
                                />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.heroContent}>
                            <Text style={styles.heroLabel}>Trip Map</Text>
                            <Text style={styles.heroTitle}>
                                {MOCK_TRIP.title}
                            </Text>
                            <Text style={styles.heroSubtitle}>
                                {MOCK_TRIP.location} • {MOCK_TRIP.days} days
                            </Text>
                        </View>
                    </ImageBackground>
                </View>

                {/* TABS */}
                <View style={styles.tabsWrapper}>
                    <TouchableOpacity
                        style={styles.tabInactive}
                        onPress={goToTimeline}
                    >
                        <Text style={styles.tabInactiveText}>Timeline</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.tabActive}>
                        <Text style={styles.tabActiveText}>Map</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.tabInactive}
                        onPress={goToGallery}
                    >
                        <Text style={styles.tabInactiveText}>Gallery</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.tabInactive}
                        onPress={goToNotes}
                    >
                        <Text style={styles.tabInactiveText}>Notes</Text>
                    </TouchableOpacity>
                </View>

                {/* MAP MOCK + LISTA DE PLACES */}
                <View style={styles.mapBox}>
                    <Ionicons
                        name="map-outline"
                        size={40}
                        color="#9CA3AF"
                        style={{ marginBottom: 8 }}
                    />
                    <Text style={styles.mapBoxTitle}>Trip Map</Text>
                    <Text style={styles.mapBoxSubtitle}>
                        Here you&apos;ll see all your saved places pinned on
                        the map.
                    </Text>
                </View>

                <View style={styles.placesHeader}>
                    <Text style={styles.placesTitle}>Saved Places</Text>
                    <Text style={styles.placesCount}>
                        {MOCK_PLACES.length} spots
                    </Text>
                </View>

                {MOCK_PLACES.map((place) => (
                    <TouchableOpacity
                        key={place.id}
                        style={styles.placeCard}
                        onPress={() =>
                            router.push(`/(app)/trip/place/${place.id}`)
                        }
                    >
                        <View style={styles.placeIconWrapper}>
                            <Ionicons
                                name="location-outline"
                                size={18}
                                color="#F9735B"
                            />
                        </View>

                        <View style={styles.placeInfo}>
                            <Text style={styles.placeName}>{place.name}</Text>
                            <Text style={styles.placeMeta}>
                                {place.type} • Day {place.day}
                            </Text>
                        </View>

                        <Ionicons
                            name="chevron-forward"
                            size={18}
                            color="#9CA3AF"
                        />
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    scrollContent: {
        paddingBottom: 16,
    },
    heroWrapper: {
        marginHorizontal: 16,
        marginTop: 8,
        marginBottom: 12,
    },
    heroBackground: {
        height: 220,
        borderRadius: 24,
        overflow: 'hidden',
    },
    heroImage: { borderRadius: 24 },
    heroOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.35)',
    },
    heroTopBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 14,
        paddingTop: 14,
    },
    heroIconButton: {
        width: 32,
        height: 32,
        borderRadius: 999,
        backgroundColor: 'rgba(0,0,0,0.35)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    heroContent: {
        flex: 1,
        justifyContent: 'flex-end',
        padding: 16,
    },
    heroLabel: {
        color: '#FCD34D',
        fontSize: 12,
        fontWeight: '600',
        marginBottom: 4,
    },
    heroTitle: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: '700',
    },
    heroSubtitle: {
        color: '#E5E7EB',
        fontSize: 13,
        marginTop: 2,
    },
    tabsWrapper: {
        flexDirection: 'row',
        backgroundColor: '#F3F4F6',
        borderRadius: 999,
        padding: 4,
        marginHorizontal: 16,
        marginBottom: 16,
    },
    tabActive: {
        flex: 1,
        borderRadius: 999,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 8,
    },
    tabActiveText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#F9735B',
    },
    tabInactive: {
        flex: 1,
        borderRadius: 999,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 8,
    },
    tabInactiveText: {
        fontSize: 13,
        color: '#9CA3AF',
        fontWeight: '500',
    },
    mapBox: {
        marginHorizontal: 20,
        marginBottom: 16,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        backgroundColor: '#F9FAFB',
        padding: 16,
        alignItems: 'center',
    },
    mapBoxTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
    },
    mapBoxSubtitle: {
        marginTop: 4,
        fontSize: 13,
        color: '#6B7280',
        textAlign: 'center',
    },
    placesHeader: {
        marginHorizontal: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
        marginTop: 4,
    },
    placesTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#111827',
    },
    placesCount: {
        fontSize: 12,
        color: '#9CA3AF',
    },
    placeCard: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 20,
        marginBottom: 8,
        padding: 10,
        borderRadius: 16,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        gap: 10,
    },
    placeIconWrapper: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#FEF2F2',
        alignItems: 'center',
        justifyContent: 'center',
    },
    placeInfo: {
        flex: 1,
    },
    placeName: {
        fontSize: 14,
        fontWeight: '600',
        color: '#111827',
    },
    placeMeta: {
        fontSize: 12,
        color: '#6B7280',
        marginTop: 2,
    },
});
