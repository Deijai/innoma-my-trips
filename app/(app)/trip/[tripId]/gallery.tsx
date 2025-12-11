// app/(app)/trip/[tripId]/gallery.tsx
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import {
    Image,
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

const MOCK_PHOTOS = [
    'https://images.unsplash.com/photo-1554797589-7241bb691973?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1526481280695-3c687fd543c0?auto=format&fit=crop&w=600&q=80',
];

export default function TripGalleryScreen() {
    const { tripId } = useLocalSearchParams<{ tripId: string }>();
    const router = useRouter();

    const goBack = () => router.back();
    const goToTimeline = () => router.replace(`/(app)/trip/${tripId}`);
    const goToMap = () => router.replace(`/(app)/trip/${tripId}/map`);
    const goToNotes = () => router.replace(`/(app)/trip/${tripId}/notes`);

    const hasPhotos = MOCK_PHOTOS.length > 0;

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
                            <Text style={styles.heroLabel}>Trip Gallery</Text>
                            <Text style={styles.heroTitle}>
                                {MOCK_TRIP.title}
                            </Text>
                            <Text style={styles.heroSubtitle}>
                                {MOCK_TRIP.location}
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

                    <TouchableOpacity
                        style={styles.tabInactive}
                        onPress={goToMap}
                    >
                        <Text style={styles.tabInactiveText}>Map</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.tabActive}>
                        <Text style={styles.tabActiveText}>Gallery</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.tabInactive}
                        onPress={goToNotes}
                    >
                        <Text style={styles.tabInactiveText}>Notes</Text>
                    </TouchableOpacity>
                </View>

                {/* GALLERY CONTENT */}
                {hasPhotos ? (
                    <View style={styles.grid}>
                        {MOCK_PHOTOS.map((uri, index) => (
                            <TouchableOpacity
                                key={index}
                                style={styles.gridItem}
                                activeOpacity={0.85}
                            >
                                <Image
                                    source={{ uri }}
                                    style={styles.gridImage}
                                />
                            </TouchableOpacity>
                        ))}
                    </View>
                ) : (
                    <View style={styles.emptyState}>
                        <Ionicons
                            name="images-outline"
                            size={40}
                            color="#9CA3AF"
                        />
                        <Text style={styles.emptyTitle}>
                            No photos yet
                        </Text>
                        <Text style={styles.emptySubtitle}>
                            Add your favorite travel memories to this trip.
                        </Text>
                    </View>
                )}

                <View style={{ marginBottom: 32 }} />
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
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginHorizontal: 16,
        gap: 8,
    },
    gridItem: {
        width: '48%',
        aspectRatio: 3 / 4,
        borderRadius: 16,
        overflow: 'hidden',
        backgroundColor: '#E5E7EB',
    },
    gridImage: {
        width: '100%',
        height: '100%',
    },
    emptyState: {
        marginTop: 40,
        marginHorizontal: 32,
        alignItems: 'center',
    },
    emptyTitle: {
        marginTop: 12,
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
    },
    emptySubtitle: {
        marginTop: 4,
        fontSize: 13,
        color: '#6B7280',
        textAlign: 'center',
    },
});
